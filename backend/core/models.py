from decimal import Decimal

from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.db.models import Q, Sum
from django.utils import timezone


class CustomUser(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = "student", "Student"
        INDUSTRY_SUPERVISOR = "industry_supervisor", "Industry Supervisor"
        ACADEMIC_SUPERVISOR = "academic_supervisor", "Academic Supervisor"
        ADMIN = "admin", "Admin"

    role = models.CharField(max_length=32, choices=Role.choices, default=Role.STUDENT)
    phone_number = models.CharField(max_length=32, blank=True)
    department = models.CharField(max_length=120, blank=True)

    def is_supervisor(self):
        return self.role in {
            self.Role.INDUSTRY_SUPERVISOR,
            self.Role.ACADEMIC_SUPERVISOR,
        }


class InternshipPlacement(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        SUBMITTED = "submitted", "Submitted"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        COMPLETED = "completed", "Completed"

    student = models.ForeignKey(
        CustomUser, on_delete=models.CASCADE, related_name="placements"
    )
    industry_supervisor = models.ForeignKey(
        CustomUser,
        on_delete=models.PROTECT,
        related_name="industry_placements",
        limit_choices_to={"role": CustomUser.Role.INDUSTRY_SUPERVISOR},
    )
    academic_supervisor = models.ForeignKey(
        CustomUser,
        on_delete=models.PROTECT,
        related_name="academic_placements",
        limit_choices_to={"role": CustomUser.Role.ACADEMIC_SUPERVISOR},
    )
    company_name = models.CharField(max_length=180)
    company_address = models.TextField()
    job_title = models.CharField(max_length=160)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(
        max_length=24, choices=Status.choices, default=Status.DRAFT
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["student"],
                condition=Q(status__in=["draft", "submitted", "approved"]),
                name="one_active_placement_per_student",
            )
        ]
        ordering = ["-created_at"]

    def clean(self):
        if self.student_id and self.student.role != CustomUser.Role.STUDENT:
            raise ValidationError({"student": "Placement owner must be a student."})
        if (
            self.industry_supervisor_id
            and self.industry_supervisor.role != CustomUser.Role.INDUSTRY_SUPERVISOR
        ):
            raise ValidationError(
                {"industry_supervisor": "User must be an industry supervisor."}
            )
        if (
            self.academic_supervisor_id
            and self.academic_supervisor.role != CustomUser.Role.ACADEMIC_SUPERVISOR
        ):
            raise ValidationError(
                {"academic_supervisor": "User must be an academic supervisor."}
            )
        if self.start_date and self.end_date and self.start_date >= self.end_date:
            raise ValidationError({"end_date": "End date must be after start date."})

    @property
    def duration_days(self):
        return (self.end_date - self.start_date).days


class WeeklyLog(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        SUBMITTED = "submitted", "Submitted"
        APPROVED = "approved", "Approved"
        CHANGES_REQUESTED = "changes_requested", "Changes Requested"

    placement = models.ForeignKey(
        InternshipPlacement, on_delete=models.CASCADE, related_name="weekly_logs"
    )
    week_number = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(52)]
    )
    start_date = models.DateField()
    end_date = models.DateField()
    activities = models.TextField()
    challenges = models.TextField(blank=True)
    skills_gained = models.TextField(blank=True)
    hours_worked = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("1.00")), MaxValueValidator(Decimal("80.00"))],
    )
    status = models.CharField(
        max_length=24, choices=Status.choices, default=Status.DRAFT
    )
    submitted_at = models.DateTimeField(null=True, blank=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    review_comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["placement", "week_number"], name="unique_log_week_per_placement"
            )
        ]
        ordering = ["placement", "week_number"]

    def clean(self):
        if self.start_date and self.end_date and self.start_date > self.end_date:
            raise ValidationError({"end_date": "Log end date cannot precede start date."})
        if self.placement_id:
            if self.start_date < self.placement.start_date or self.end_date > self.placement.end_date:
                raise ValidationError(
                    "Weekly log dates must be within the placement period."
                )

    def can_transition_to(self, next_status):
        allowed = {
            self.Status.DRAFT: {self.Status.SUBMITTED},
            self.Status.CHANGES_REQUESTED: {self.Status.SUBMITTED},
            self.Status.SUBMITTED: {
                self.Status.APPROVED,
                self.Status.CHANGES_REQUESTED,
            },
            self.Status.APPROVED: set(),
        }
        return next_status in allowed[self.status]

    def transition_to(self, next_status, actor, comment=""):
        if not self.can_transition_to(next_status):
            raise ValidationError(
                f"Weekly log cannot move from {self.status} to {next_status}."
            )
        if next_status == self.Status.SUBMITTED:
            self.submitted_at = timezone.now()
        if next_status in {self.Status.APPROVED, self.Status.CHANGES_REQUESTED}:
            if not actor.is_supervisor():
                raise ValidationError("Only supervisors can review weekly logs.")
            self.reviewed_at = timezone.now()
            self.review_comment = comment
        self.status = next_status
        self.save()
        ReviewAudit.objects.create(
            weekly_log=self,
            actor=actor,
            action=next_status,
            comment=comment,
        )


class ReviewAudit(models.Model):
    weekly_log = models.ForeignKey(
        WeeklyLog, on_delete=models.CASCADE, related_name="audit_trail"
    )
    actor = models.ForeignKey(CustomUser, on_delete=models.PROTECT)
    action = models.CharField(max_length=40)
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]


class EvaluationCriteria(models.Model):
    name = models.CharField(max_length=120, unique=True)
    description = models.TextField(blank=True)
    weight = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.01")), MaxValueValidator(Decimal("100.00"))],
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name_plural = "evaluation criteria"

    @classmethod
    def active_weight_total(cls):
        total = cls.objects.filter(is_active=True).aggregate(total=Sum("weight"))["total"]
        return total or Decimal("0.00")

    def clean(self):
        total = EvaluationCriteria.active_weight_total()
        if self.pk:
            previous = EvaluationCriteria.objects.filter(pk=self.pk).first()
            if previous and previous.is_active:
                total -= previous.weight
        if self.is_active and total + self.weight > Decimal("100.00"):
            raise ValidationError("Active evaluation criteria weights cannot exceed 100%.")

    def __str__(self):
        return self.name


class Evaluation(models.Model):
    placement = models.OneToOneField(
        InternshipPlacement, on_delete=models.CASCADE, related_name="evaluation"
    )
    evaluator = models.ForeignKey(CustomUser, on_delete=models.PROTECT)
    remarks = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def weighted_score(self):
        return sum(score.weighted_value for score in self.scores.select_related("criteria"))


class EvaluationScore(models.Model):
    evaluation = models.ForeignKey(
        Evaluation, on_delete=models.CASCADE, related_name="scores"
    )
    criteria = models.ForeignKey(EvaluationCriteria, on_delete=models.PROTECT)
    score = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.00")), MaxValueValidator(Decimal("100.00"))],
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["evaluation", "criteria"], name="unique_score_per_criteria"
            )
        ]

    @property
    def weighted_value(self):
        return (self.score * self.criteria.weight / Decimal("100.00")).quantize(
            Decimal("0.01")
        )
