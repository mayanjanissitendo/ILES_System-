# ILES Mark Backend Package

This package handles the prompts assigned to Mark in `ILES_Group11_Allocations.pdf`.

## Covered Prompts

- Day 1: Custom user roles and core models for placements, weekly logs, evaluations, and criteria.
- Day 2: Internship placement CRUD with no overlapping placement dates.
- Day 3: Weekly log CRUD with draft/submitted states, deadline enforcement, and locked reviewed logs.
- Day 4: Supervisor review workflow with comments, approvals, and timestamps.
- Day 5: Academic/workplace/logbook evaluation with 40/30/30 weighted scoring.
- Day 6: Dashboard aggregation APIs and score breakdown endpoints.
- Day 7: Final validation, permissions, admin registration, and starter tests.

## API Endpoints

All endpoints start with `/api/`:

- `/api/users/`
- `/api/placements/`
- `/api/weekly-logs/`
- `/api/weekly-logs/{id}/submit/`
- `/api/weekly-logs/{id}/review/`
- `/api/evaluation-criteria/`
- `/api/evaluations/`
- `/api/dashboards/`
- `/api/dashboards/scores/`
- `/api/dashboards/pending-reviews/`

## Local Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py test
python manage.py runserver
```

## Git Workflow From The PDF

The PDF says to work from `develop`, create a Mark feature branch, push it, and open a pull request:

```bash
git checkout develop
git pull origin develop
git checkout -b mark/backend-foundation
git add backend README_MARK_BACKEND.md
git commit -m "feat: add ILES backend models and APIs"
git push -u origin mark/backend-foundation
```

I could not push this automatically because the PDF only shows `git clone ILES_System-`, which is not a complete Git repository URL.
