from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    EvaluationCriteriaViewSet,
    EvaluationViewSet,
    InternshipPlacementViewSet,
    WeeklyLogViewSet,
    dashboard_summary,
)


router = DefaultRouter()
router.register("placements", InternshipPlacementViewSet)
router.register("weekly-logs", WeeklyLogViewSet)
router.register("evaluation-criteria", EvaluationCriteriaViewSet)
router.register("evaluations", EvaluationViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("dashboard/summary/", dashboard_summary, name="dashboard-summary"),
]
