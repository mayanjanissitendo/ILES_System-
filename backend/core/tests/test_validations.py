from datetime import date
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import TestCase

from core.models import (
    CustomUser,
    EvaluationCriteria,
    InternshipPlacement,
    ReviewAudit,
    WeeklyLog,
)


class MiracleBackendValidationTests(TestCase):
    def setUp(self):
        self.student = CustomUser.objects.create_user(
            username="student", password="pass", role=CustomUser.Role.STUDENT
        )
        self.industry_supervisor = CustomUser.objects.create_user(
            username="industry",
            password="pass",
            role=CustomUser.Role.INDUSTRY_SUPERVISOR,
        )
        self.academic_supervisor = CustomUser.objects.create_user(
            username="academic",
            password="pass",
            role=CustomUser.Role.ACADEMIC_SUPERVISOR,
        )
        self.placement = InternshipPlacement.objects.create(
            student=self.student,
            industry_supervisor=self.industry_supervisor,
            academic_supervisor=self.academic_supervisor,
            company_name="Soft Labs",
            company_address="Nairobi",
            job_title="Backend Intern",
            start_date=date(2026, 6, 1),
            end_date=date(2026, 8, 31),
        )

    def test_placement_rejects_invalid_date_range(self):
        placement = InternshipPlacement(
            student=self.student,
            industry_supervisor=self.industry_supervisor,
            academic_supervisor=self.academic_supervisor,
            company_name="Bad Dates Ltd",
            company_address="Nairobi",
            job_title="Intern",
            start_date=date(2026, 9, 1),
            end_date=date(2026, 8, 31),
        )

        with self.assertRaises(ValidationError):
            placement.clean()

    def test_weekly_log_must_stay_inside_placement_dates(self):
        weekly_log = WeeklyLog(
            placement=self.placement,
            week_number=1,
            start_date=date(2026, 5, 20),
            end_date=date(2026, 5, 26),
            activities="Orientation",
            hours_worked=Decimal("20.00"),
        )

        with self.assertRaises(ValidationError):
            weekly_log.clean()

    def test_weekly_log_transition_creates_audit_trail(self):
        weekly_log = WeeklyLog.objects.create(
            placement=self.placement,
            week_number=1,
            start_date=date(2026, 6, 1),
            end_date=date(2026, 6, 7),
            activities="Built serializers",
            hours_worked=Decimal("35.00"),
        )

        weekly_log.transition_to(WeeklyLog.Status.SUBMITTED, self.student)
        weekly_log.transition_to(
            WeeklyLog.Status.APPROVED,
            self.industry_supervisor,
            "Good detail and evidence.",
        )

        weekly_log.refresh_from_db()
        self.assertEqual(weekly_log.status, WeeklyLog.Status.APPROVED)
        self.assertEqual(ReviewAudit.objects.filter(weekly_log=weekly_log).count(), 2)

    def test_student_cannot_approve_weekly_log(self):
        weekly_log = WeeklyLog.objects.create(
            placement=self.placement,
            week_number=2,
            start_date=date(2026, 6, 8),
            end_date=date(2026, 6, 14),
            activities="API testing",
            hours_worked=Decimal("30.00"),
            status=WeeklyLog.Status.SUBMITTED,
        )

        with self.assertRaises(ValidationError):
            weekly_log.transition_to(WeeklyLog.Status.APPROVED, self.student)

    def test_active_criteria_weights_cannot_exceed_100_percent(self):
        EvaluationCriteria.objects.create(name="Professionalism", weight=Decimal("60.00"))
        criteria = EvaluationCriteria(name="Technical Skill", weight=Decimal("50.00"))

        with self.assertRaises(ValidationError):
            criteria.clean()
