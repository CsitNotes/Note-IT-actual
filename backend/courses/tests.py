from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.urls import reverse

from .models import Course, Resource, Semester, Subject


class CatalogEndpointTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.course = Course.objects.create(name='BCSIT', description='Bachelor of Computer System and Information Technology')
        cls.semester = Semester.objects.create(course=cls.course, number=1)
        cls.subject = Subject.objects.create(
            semester=cls.semester,
            code='ENG101',
            name='English',
            description='Foundation of descriptive English',
        )

    def test_course_list(self):
        response = self.client.get(reverse('course-list'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [
            {'id': self.course.id, 'name': 'BCSIT', 'description': self.course.description},
        ])

    def test_semester_list_for_course(self):
        response = self.client.get(reverse('semester-list', args=[self.course.id]))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [{'id': self.semester.id, 'number': 1}])

    def test_subject_list_for_semester(self):
        response = self.client.get(reverse('subject-list', args=[self.semester.id]))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [
            {
                'id': self.subject.id,
                'code': 'ENG101',
                'name': 'English',
                'description': 'Foundation of descriptive English',
            },
        ])

    def test_missing_course_returns_404(self):
        response = self.client.get(reverse('semester-list', args=[9999]))
        self.assertEqual(response.status_code, 404)
        self.assertIn('detail', response.json())

    def test_missing_semester_returns_404(self):
        response = self.client.get(reverse('subject-list', args=[9999]))
        self.assertEqual(response.status_code, 404)
        self.assertIn('detail', response.json())

    def test_empty_lists(self):
        empty_course = Course.objects.create(name='BBA')
        self.assertEqual(self.client.get(reverse('semester-list', args=[empty_course.id])).json(), [])
        empty_semester = Semester.objects.create(course=empty_course, number=2)
        self.assertEqual(self.client.get(reverse('subject-list', args=[empty_semester.id])).json(), [])


class ResourceEndpointTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        course = Course.objects.create(name='BCSIT')
        semester = Semester.objects.create(course=course, number=1)
        cls.subject = Subject.objects.create(semester=semester, code='ENG101', name='English')
        cls.notes = Resource.objects.create(
            subject=cls.subject, title='Unit 1 Notes', type='notes', url='https://example.com/notes.pdf',
        )
        cls.syllabus = Resource.objects.create(
            subject=cls.subject, title='Unit 1 Syllabus', type='syllabus', url='https://example.com/syllabus.pdf',
        )

    def url(self, subject_id=None, query=''):
        return reverse('resource-list', args=[subject_id if subject_id is not None else self.subject.id]) + query

    def test_list_all_resources_without_login(self):
        response = self.client.get(self.url())
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(len(data), 2)
        self.assertEqual(
            {item['title'] for item in data}, {'Unit 1 Notes', 'Unit 1 Syllabus'},
        )
        self.assertEqual(set(data[0]), {'id', 'title', 'type', 'url', 'created_at'})
        self.assertIsNotNone(data[0]['created_at'])

    def test_filter_by_type(self):
        response = self.client.get(self.url(query='?type=notes'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [{
            'id': self.notes.id,
            'title': 'Unit 1 Notes',
            'type': 'notes',
            'url': 'https://example.com/notes.pdf',
            'created_at': self.notes.created_at.isoformat().replace('+00:00', 'Z'),
        }])

    def test_bad_type_returns_400(self):
        response = self.client.get(self.url(query='?type=invalid'))
        self.assertEqual(response.status_code, 400)
        self.assertIn('type', response.json())

    def test_missing_subject_returns_404(self):
        response = self.client.get(self.url(subject_id=9999))
        self.assertEqual(response.status_code, 404)
        self.assertIn('detail', response.json())

    def test_empty_resource_list(self):
        empty_subject = Subject.objects.create(
            semester=self.subject.semester, code='MTH105', name='Mathematics-I',
        )
        response = self.client.get(self.url(subject_id=empty_subject.id))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])

    def test_resource_url_is_validated(self):
        resource = Resource(
            subject=self.subject, title='Broken', type='notes', url='not a url',
        )
        with self.assertRaises(ValidationError):
            resource.full_clean()

    def test_long_resource_url_is_returned_intact(self):
        long_url = 'https://drive.google.com/file/d/' + 'a' * 450
        resource = Resource(subject=self.subject, title='Long Link', type='question', url=long_url)
        resource.full_clean()
        resource.save()
        response = self.client.get(self.url(query='?type=question'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]['url'], long_url)


class CorsHeaderTests(TestCase):
    def test_allowed_origin_gets_cors_header(self):
        response = self.client.get(reverse('course-list'), HTTP_ORIGIN='http://localhost:5173')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response['Access-Control-Allow-Origin'], 'http://localhost:5173')

    def test_preflight_from_allowed_origin(self):
        response = self.client.options(
            reverse('course-list'),
            HTTP_ORIGIN='http://127.0.0.1:5173',
            HTTP_ACCESS_CONTROL_REQUEST_METHOD='GET',
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response['Access-Control-Allow-Origin'], 'http://127.0.0.1:5173')

    def test_disallowed_origin_gets_no_cors_header(self):
        response = self.client.get(reverse('course-list'), HTTP_ORIGIN='https://example.com')
        self.assertEqual(response.status_code, 200)
        self.assertNotIn('Access-Control-Allow-Origin', response)


class AdminFilterTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.staff = get_user_model().objects.create_superuser('admin', 'admin@example.com', 'secret12345')
        cls.course = Course.objects.create(name='BCSIT')
        cls.other_course = Course.objects.create(name='BBA')
        cls.semester = Semester.objects.create(course=cls.course, number=1)
        cls.other_semester = Semester.objects.create(course=cls.course, number=2)
        cls.subject = Subject.objects.create(semester=cls.semester, code='ENG101', name='English')
        cls.other_subject = Subject.objects.create(
            semester=cls.other_semester, code='MTH105', name='Mathematics-I',
        )
        cls.notes = Resource.objects.create(
            subject=cls.subject, title='Unit 1 Notes', type='notes', url='https://example.com/notes.pdf',
        )
        cls.question = Resource.objects.create(
            subject=cls.other_subject, title='Model Question', type='question', url='https://example.com/q.pdf',
        )

    def setUp(self):
        self.client.force_login(self.staff)

    def test_resource_list_filters_by_type(self):
        response = self.client.get(
            reverse('admin:courses_resource_changelist'), {'type__exact': 'notes'},
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Unit 1 Notes')
        self.assertNotContains(response, 'Model Question')

    def test_resource_list_filters_by_course_and_semester(self):
        response = self.client.get(
            reverse('admin:courses_resource_changelist'),
            {
                'subject__semester__course__id__exact': self.course.id,
                'subject__semester__id__exact': self.semester.id,
            },
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Unit 1 Notes')
        self.assertNotContains(response, 'Model Question')

    def test_subject_list_filters_by_course_and_semester(self):
        response = self.client.get(
            reverse('admin:courses_subject_changelist'),
            {
                'semester__course__id__exact': self.course.id,
                'semester__id__exact': self.semester.id,
            },
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'ENG101')
        self.assertNotContains(response, 'MTH105')

    def test_semester_list_filters_by_course(self):
        response = self.client.get(
            reverse('admin:courses_semester_changelist'),
            {'course__id__exact': self.course.id},
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'BCSIT')

    def test_admin_can_add_resource(self):
        response = self.client.post(
            reverse('admin:courses_resource_add'),
            {
                'subject': self.subject.id,
                'title': 'New Syllabus',
                'type': 'syllabus',
                'url': 'https://example.com/new.pdf',
            },
        )
        self.assertEqual(response.status_code, 302)
        self.assertTrue(Resource.objects.filter(title='New Syllabus', type='syllabus').exists())
