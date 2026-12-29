from django.contrib import admin

from .models import Feedback


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'rating', 'created_at', 'message')
    list_filter = ('rating',)
    list_select_related = ('user',)
    search_fields = ('user__username', 'message')
