from rest_framework import serializers

from .models import (
    CustomUser,
    Evaluation,
    EvaluationCriteria,
    EvaluationScore,
    InternshipPlacement,
    ReviewAudit,
    WeeklyLog,
)


class UserSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ["id", "username", "first_name", "last_name", "email", "role"]


class InternshipPlacementSerializer(serializers.ModelSerializer):
    duration_days = serializers.IntegerField(read_only=True)

    class Meta:
        model = InternshipPlacement
        fields = [
            "id",
            "student",
            "industry_supervisor",
            "academic_supervisor",
            "company_name",
            "company_address",
            "job_title",
            "start_date",
            "end_date",
            "duration_days",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["created_at", "updated_at"]

    def validate(self, attrs):
        source = self.instance
        instance = InternshipPlacement(
            student=attrs.get("student", getattr(source, "student", None)),
            industry_supervisor=attrs.get(
                "industry_supervisor", getattr(source, "industry_supervisor", None)
            ),
            academic_supervisor=attrs.get(
                "academic_supervisor", getattr(source, "academic_supervisor", None)
            ),
            company_name=attrs.get("company_name", getattr(source, "company_name", "")),
            company_address=attrs.get(
                "company_address", getattr(source, "company_address", "")
            ),
            job_title=attrs.get("job_title", getattr(source, "job_title", "")),
            start_date=attrs.get("start_date", getattr(source, "start_date", None)),
            end_date=attrs.get("end_date", getattr(source, "end_date", None)),
            status=attrs.get("status", getattr(source, "status", InternshipPlacement.Status.DRAFT)),
        )
        instance.clean()
        return attrs


class ReviewAuditSerializer(serializers.ModelSerializer):
    actor = UserSummarySerializer(read_only=True)

    class Meta:
        model = ReviewAudit
        fields = ["id", "actor", "action", "comment", "created_at"]


class WeeklyLogSerializer(serializers.ModelSerializer):
    audit_trail = ReviewAuditSerializer(many=True, read_only=True)

    class Meta:
        model = WeeklyLog
        fields = [
            "id",
            "placement",
            "week_number",
            "start_date",
            "end_date",
            "activities",
            "challenges",
            "skills_gained",
            "hours_worked",
            "status",
            "submitted_at",
            "reviewed_at",
            "review_comment",
            "audit_trail",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "status",
            "submitted_at",
            "reviewed_at",
            "review_comment",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        source = self.instance
        instance = WeeklyLog(
            placement=attrs.get("placement", getattr(source, "placement", None)),
            week_number=attrs.get("week_number", getattr(source, "week_number", None)),
            start_date=attrs.get("start_date", getattr(source, "start_date", None)),
            end_date=attrs.get("end_date", getattr(source, "end_date", None)),
            activities=attrs.get("activities", getattr(source, "activities", "")),
            challenges=attrs.get("challenges", getattr(source, "challenges", "")),
            skills_gained=attrs.get("skills_gained", getattr(source, "skills_gained", "")),
            hours_worked=attrs.get("hours_worked", getattr(source, "hours_worked", None)),
            status=attrs.get("status", getattr(source, "status", WeeklyLog.Status.DRAFT)),
        )
        instance.clean()
        return attrs


class WeeklyLogTransitionSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=[
            WeeklyLog.Status.SUBMITTED,
            WeeklyLog.Status.APPROVED,
            WeeklyLog.Status.CHANGES_REQUESTED,
        ]
    )
    comment = serializers.CharField(required=False, allow_blank=True)


class EvaluationCriteriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = EvaluationCriteria
        fields = ["id", "name", "description", "weight", "is_active"]

    def validate(self, attrs):
        source = self.instance
        instance = EvaluationCriteria(
            pk=getattr(source, "pk", None),
            name=attrs.get("name", getattr(source, "name", "")),
            description=attrs.get("description", getattr(source, "description", "")),
            weight=attrs.get("weight", getattr(source, "weight", None)),
            is_active=attrs.get("is_active", getattr(source, "is_active", True)),
        )
        instance.clean()
        return attrs


class EvaluationScoreSerializer(serializers.ModelSerializer):
    weighted_value = serializers.DecimalField(
        max_digits=6, decimal_places=2, read_only=True
    )

    class Meta:
        model = EvaluationScore
        fields = ["id", "criteria", "score", "weighted_value"]


class EvaluationSerializer(serializers.ModelSerializer):
    scores = EvaluationScoreSerializer(many=True)
    weighted_score = serializers.DecimalField(
        max_digits=6, decimal_places=2, read_only=True
    )

    class Meta:
        model = Evaluation
        fields = ["id", "placement", "evaluator", "remarks", "scores", "weighted_score"]

    def create(self, validated_data):
        scores_data = validated_data.pop("scores", [])
        evaluation = Evaluation.objects.create(**validated_data)
        for score_data in scores_data:
            EvaluationScore.objects.create(evaluation=evaluation, **score_data)
        return evaluation
