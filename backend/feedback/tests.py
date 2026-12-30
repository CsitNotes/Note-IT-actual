from django.contrib import admin
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Feedback

User = get_user_model()


class FeedbackEndpointTests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.user = User.objects.create_user(username='student1', email='student@example.com', password='secret12345')
        cls.token = Token.objects.create(user=cls.user)

    def auth(self):
        self.client.credentials(HTTP_AUTHORIZATION=f'Token {self.token.key}')

    def post(self, **data):
        return self.client.post(reverse('feedback-create'), data, format='json')

    def test_create_feedback_with_rating(self):
        self.auth()
        response = self.post(message='Great site!', rating=5)
        self.assertEqual(response.status_code, 201)
        feedback = Feedback.objects.get()
        self.assertEqual(feedback.user, self.user)
        self.assertEqual(response.json(), {
            'id': feedback.id,
            'message': 'Great site!',
            'rating': 5,
            'created_at': feedback.created_at.isoformat().replace('+00:00', 'Z'),
        })

    def test_rating_is_optional(self):
        self.auth()
        response = self.post(message='Great site!')
        self.assertEqual(response.status_code, 201)
        self.assertIsNone(response.json()['rating'])

    def test_empty_message_returns_400(self):
        self.auth()
        for message in ('', '   '):
            response = self.post(message=message)
            self.assertEqual(response.status_code, 400)
            self.assertIn('message', response.json())

    def test_rating_out_of_range_returns_400(self):
        self.auth()
        for rating in (0, 6):
            response = self.post(message='Great site!', rating=rating)
            self.assertEqual(response.status_code, 400)
            self.assertIn('rating', response.json())

    def test_login_required(self):
        for credentials in ({}, {'HTTP_AUTHORIZATION': 'Token invalidtoken'}):
            self.client.credentials(**credentials)
            response = self.post(message='Great site!')
            self.assertEqual(response.status_code, 401)
        self.assertEqual(Feedback.objects.count(), 0)

    def test_registered_in_admin(self):
        self.assertIn(Feedback, admin.site._registry)
