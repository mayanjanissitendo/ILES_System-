from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import (
    CustomUser,
    Evaluation,
    EvaluationCriteria,
    EvaluationScore,
    InternshipPlacement,
    ReviewAudit,
    WeeklyLog,
)


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (("ILES Profile", {"fields": ("role", "phone_number", "department")}),)
    list_display = ["username", "email", "role", "is_staff"]


admin.site.register(InternshipPlacement)
admin.site.register(WeeklyLog)
admin.site.register(ReviewAudit)
admin.site.register(EvaluationCriteria)
admin.site.register(Evaluation)
admin.site.register(EvaluationScore)
