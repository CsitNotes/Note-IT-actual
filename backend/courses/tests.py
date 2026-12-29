from django.test import TestCase
from django.urls import reverse

from .models import Course, Semester, Subject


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
