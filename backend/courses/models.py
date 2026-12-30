from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Course(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Semester(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='semesters')
    number = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(8)],
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['course', 'number'], name='unique_semester_per_course'),
        ]
        ordering = ['number']

    def __str__(self):
        return f'{self.course.name} - Semester {self.number}'


class Subject(models.Model):
    semester = models.ForeignKey(Semester, on_delete=models.CASCADE, related_name='subjects')
    code = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    def __str__(self):
        return f'{self.code} - {self.name}'


class Resource(models.Model):
    class Type(models.TextChoices):
        NOTES = 'notes', 'Notes'
        SYLLABUS = 'syllabus', 'Syllabus'
        QUESTION = 'question', 'Question'

    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='resources')
    title = models.CharField(max_length=200)
    type = models.CharField(max_length=10, choices=Type.choices)
    url = models.URLField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.title} ({self.type})'
