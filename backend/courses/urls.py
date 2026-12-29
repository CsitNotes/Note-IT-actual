from django.urls import path

from . import views

urlpatterns = [
    path('courses/', views.course_list, name='course-list'),
    path('courses/<int:course_id>/semesters/', views.semester_list, name='semester-list'),
    path('semesters/<int:semester_id>/subjects/', views.subject_list, name='subject-list'),
    path('subjects/<int:subject_id>/resources/', views.resource_list, name='resource-list'),
]
