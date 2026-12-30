from rest_framework import serializers

from .models import Feedback


class FeedbackSerializer(serializers.ModelSerializer):
    message = serializers.CharField(trim_whitespace=True)
    rating = serializers.IntegerField(min_value=1, max_value=5, required=False, allow_null=True)

    class Meta:
        model = Feedback
        fields = ('id', 'message', 'rating', 'created_at')
