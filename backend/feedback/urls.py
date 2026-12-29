from django.urls import path

from . import views

urlpatterns = [
    path('feedback/', views.feedback_create, name='feedback-create'),
]
