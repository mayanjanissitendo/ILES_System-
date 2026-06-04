from django.db.models import Avg, Count, Sum
from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response

from .models import Evaluation, EvaluationCriteria, InternshipPlacement, WeeklyLog
from .serializers import (
    EvaluationCriteriaSerializer,
    EvaluationSerializer,
    InternshipPlacementSerializer,
    WeeklyLogSerializer,
    WeeklyLogTransitionSerializer,
)


class IsSupervisorOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and (
            request.user.is_staff or request.user.is_supervisor()
        )


class InternshipPlacementViewSet(viewsets.ModelViewSet):
    queryset = InternshipPlacement.objects.select_related(
        "student", "industry_supervisor", "academic_supervisor"
    )
    serializer_class = InternshipPlacementSerializer


class WeeklyLogViewSet(viewsets.ModelViewSet):
    queryset = WeeklyLog.objects.select_related("placement", "placement__student").prefetch_related(
        "audit_trail"
    )
    serializer_class = WeeklyLogSerializer

    @action(detail=True, methods=["post"], url_path="transition")
    def transition(self, request, pk=None):
        weekly_log = self.get_object()
        serializer = WeeklyLogTransitionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        weekly_log.transition_to(
            serializer.validated_data["status"],
            request.user,
            serializer.validated_data.get("comment", ""),
        )
        return Response(WeeklyLogSerializer(weekly_log).data, status=status.HTTP_200_OK)


class EvaluationCriteriaViewSet(viewsets.ModelViewSet):
    queryset = EvaluationCriteria.objects.all()
    serializer_class = EvaluationCriteriaSerializer
    permission_classes = [IsSupervisorOrAdmin]


class EvaluationViewSet(viewsets.ModelViewSet):
    queryset = Evaluation.objects.select_related("placement", "evaluator").prefetch_related(
        "scores__criteria"
    )
    serializer_class = EvaluationSerializer
    permission_classes = [IsSupervisorOrAdmin]


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def dashboard_summary(request):
    total_logs = WeeklyLog.objects.count()
    approved_logs = WeeklyLog.objects.filter(status=WeeklyLog.Status.APPROVED).count()
    placement_statuses = (
        InternshipPlacement.objects.values("status").annotate(count=Count("id")).order_by("status")
    )
    log_statuses = WeeklyLog.objects.values("status").annotate(count=Count("id")).order_by("status")
    total_hours = WeeklyLog.objects.aggregate(total=Sum("hours_worked"))["total"] or 0
    average_score = Evaluation.objects.annotate(score_total=Sum("scores__score")).aggregate(
        average=Avg("score_total")
    )["average"]

    return Response(
        {
            "generated_at": timezone.now(),
            "placements_by_status": list(placement_statuses),
            "weekly_logs_by_status": list(log_statuses),
            "weekly_log_approval_rate": round((approved_logs / total_logs) * 100, 2)
            if total_logs
            else 0,
            "total_hours_logged": total_hours,
            "average_raw_evaluation_score": average_score or 0,
        }
    )
