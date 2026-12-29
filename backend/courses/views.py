from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Course, Resource, Semester, Subject
from .serializers import CourseSerializer, ResourceSerializer, SemesterSerializer, SubjectSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def course_list(request):
    courses = Course.objects.all()
    return Response(CourseSerializer(courses, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def semester_list(request, course_id):
    course = get_object_or_404(Course, pk=course_id)
    semesters = course.semesters.all()
    return Response(SemesterSerializer(semesters, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def subject_list(request, semester_id):
    semester = get_object_or_404(Semester, pk=semester_id)
    subjects = semester.subjects.all()
    return Response(SubjectSerializer(subjects, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def resource_list(request, subject_id):
    subject = get_object_or_404(Subject, pk=subject_id)
    resource_type = request.query_params.get('type')
    resources = subject.resources.all()
    if resource_type is not None:
        if resource_type not in Resource.Type.values:
            return Response(
                {'type': [f'"{resource_type}" is not a valid choice.']},
                status=400,
            )
        resources = resources.filter(type=resource_type)
    return Response(ResourceSerializer(resources, many=True).data)
