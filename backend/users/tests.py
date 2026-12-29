from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.authtoken.models import Token
from rest_framework.authentication import TokenAuthentication
from rest_framework.test import APITestCase

User = get_user_model()


class SignupTests(APITestCase):
    def signup(self, **data):
        return self.client.post(reverse('signup'), data, format='json')

    def test_signup_creates_user_and_returns_token(self):
        response = self.signup(username='student1', email='student@example.com', password='secret12345')
        self.assertEqual(response.status_code, 201)
        user = User.objects.get(username='student1')
        self.assertTrue(user.check_password('secret12345'))
        token = Token.objects.get(user=user)
        self.assertEqual(response.json(), {
            'token': token.key,
            'user': {'id': user.id, 'username': 'student1', 'email': 'student@example.com'},
        })
        authenticated, _ = TokenAuthentication().authenticate_credentials(token.key)
        self.assertEqual(authenticated, user)

    def test_duplicate_username_returns_field_error(self):
        self.signup(username='student1', email='student@example.com', password='secret12345')
        response = self.signup(username='student1', email='other@example.com', password='secret12345')
        self.assertEqual(response.status_code, 400)
        self.assertIn('username', response.json())

    def test_duplicate_email_returns_field_error(self):
        self.signup(username='student1', email='student@example.com', password='secret12345')
        response = self.signup(username='student2', email='STUDENT@example.com', password='secret12345')
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.json())

    def test_invalid_email_returns_field_error(self):
        response = self.signup(username='student1', email='not-an-email', password='secret12345')
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.json())

    def test_weak_password_returns_field_error(self):
        response = self.signup(username='student1', email='student@example.com', password='123')
        self.assertEqual(response.status_code, 400)
        self.assertIn('password', response.json())

    def test_missing_required_fields(self):
        response = self.signup(username='student1')
        self.assertEqual(response.status_code, 400)
        self.assertIn('email', response.json())
        self.assertIn('password', response.json())
