from django.contrib import admin

from .models import Course, Resource, Semester, Subject


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'description')
    search_fields = ('name',)


@admin.register(Semester)
class SemesterAdmin(admin.ModelAdmin):
    list_display = ('id', 'course', 'number')
    list_filter = ('course',)
    list_select_related = ('course',)


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ('id', 'code', 'name', 'semester')
    list_filter = ('semester__course', 'semester')
    list_select_related = ('semester', 'semester__course')
    search_fields = ('code', 'name')


@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'type', 'subject', 'created_at')
    list_filter = ('type', 'subject__semester__course', 'subject__semester')
    list_select_related = ('subject', 'subject__semester', 'subject__semester__course')
    search_fields = ('title', 'subject__code', 'subject__name')
