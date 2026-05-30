# Internship Logging & Evaluation System (ILES)

## Project Overview
This repository contains the full-stack codebase for the **Internship Logging & Evaluation System (ILES)**, developed for **CSC 1202: Software Development Project (2026)** at CIT under **Dr. Peter Khisa Wakholi**. 

ILES is a workflow-driven platform designed to manage internship placements, weekly activity logs, supervisor reviews, academic evaluations, weighted performance scoring, and institutional dashboards.

## System Architecture & Tech Stack
- **Backend**: Django REST Framework (Python)
- **Database**: PostgreSQL
- **Frontend**: React + Vite styled with Tailwind CSS
- **Testing**: Pytest (Backend) & Jest / React Testing Library (Frontend)

## Core System Roles
1. **Student Intern**: Logs weekly activities and tracks placement status.
2. **Workplace Supervisor**: Reviews weekly logbooks and submits workplace evaluations.
3. **Academic Supervisor**: Conducts academic assessments and grading.
4. **Internship Administrator**: Manages users, roles, placements, and system-wide dashboards.

## Key Modules
- **User & Role Management**: Custom user model with Role-Based Access Control (RBAC).
- **Internship Placement**: Avoids overlapping dates and enforces structural validation.
- **Weekly Logbook Workflow**: Manages logbook states (`Draft` ➔ `Submitted` ➔ `Reviewed` ➔ `Approved`).
- **Weighted Score Computation**: Automates grading using weighted formulas (e.g., 40% + 30% + 30%).
- **Dashboards & Reporting**: Aggregates statistical metrics for administrators and supervisors.

---

## Course Deliverables & Timeline
- [ ] **Week 3**: Proposal & Design (ERD + Workflow Diagram)
- [ ] **Week 8**: Midterm Prototype Presentation (Core functional system)
- [ ] **Week 12**: Final Deployed System & Technical Documentation

---

## Local Setup Instructions

### Backend (Django)
1. Navigate to backend: `cd backend`
2. Create and activate a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Install base dependencies:
   ```powershell
   pip install django djangorestframework psycopg2-binary pytest-django
   ```

### Frontend (React)
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Run local server: `npm run dev`
