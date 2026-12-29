from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Course, Semester, Subject
from .serializers import CourseSerializer, SemesterSerializer, SubjectSerializer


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
