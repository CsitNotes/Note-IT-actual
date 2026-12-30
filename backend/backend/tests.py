from django.conf import settings
from django.test import TestCase, override_settings


class ProductionSettingsTests(TestCase):
    def test_static_files_configured_for_production(self):
        self.assertEqual(settings.STATIC_ROOT, settings.BASE_DIR / 'staticfiles')
        self.assertIn('whitenoise.middleware.WhiteNoiseMiddleware', settings.MIDDLEWARE)
        self.assertEqual(
            settings.STORAGES['staticfiles']['BACKEND'],
            'whitenoise.storage.CompressedStaticFilesStorage',
        )

    def test_allowed_hosts_is_not_wildcard(self):
        self.assertNotIn('*', settings.ALLOWED_HOSTS)

    @override_settings(DEBUG=False, ALLOWED_HOSTS=['testserver'])
    def test_admin_login_loads_with_styling(self):
        response = self.client.get('/admin/login/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, '/static/admin/css/base.css')
        self.assertContains(response, '/static/admin/css/login.css')
