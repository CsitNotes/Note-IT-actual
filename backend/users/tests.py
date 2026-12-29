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


class AuthFlowTests(APITestCase):
    def setUp(self):
        response = self.client.post(
            reverse('signup'),
            {'username': 'student1', 'email': 'student@example.com', 'password': 'secret12345'},
            format='json',
        )
        self.assertEqual(response.status_code, 201)
        self.token = response.json()['token']
        self.user = User.objects.get(username='student1')

    def auth(self):
        return self.client.credentials(HTTP_AUTHORIZATION=f'Token {self.token}')

    def test_login_with_username(self):
        response = self.client.post(
            reverse('login'), {'login': 'student1', 'password': 'secret12345'}, format='json',
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {
            'token': self.token,
            'user': {'id': self.user.id, 'username': 'student1', 'email': 'student@example.com'},
        })

    def test_login_with_email(self):
        response = self.client.post(
            reverse('login'), {'login': 'STUDENT@example.com', 'password': 'secret12345'}, format='json',
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['token'], self.token)

    def test_login_with_bad_credentials(self):
        for login, password in [('student1', 'wrongpass'), ('nobody', 'secret12345')]:
            response = self.client.post(
                reverse('login'), {'login': login, 'password': password}, format='json',
            )
            self.assertEqual(response.status_code, 400)
            self.assertIn('detail', response.json())

    def test_me_requires_token(self):
        self.assertEqual(self.client.get(reverse('me')).status_code, 401)
        self.client.credentials(HTTP_AUTHORIZATION='Token invalidtoken')
        self.assertEqual(self.client.get(reverse('me')).status_code, 401)

    def test_me_returns_current_user(self):
        self.auth()
        response = self.client.get(reverse('me'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {
            'id': self.user.id, 'username': 'student1', 'email': 'student@example.com',
        })

    def test_logout_deletes_token(self):
        self.auth()
        response = self.client.post(reverse('logout'))
        self.assertEqual(response.status_code, 204)
        self.assertEqual(response.content, b'')
        self.assertFalse(Token.objects.filter(user=self.user).exists())
        self.assertEqual(self.client.get(reverse('me')).status_code, 401)

    def test_logout_requires_token(self):
        self.assertEqual(self.client.post(reverse('logout')).status_code, 401)
