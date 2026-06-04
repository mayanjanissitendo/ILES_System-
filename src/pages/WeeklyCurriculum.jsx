import { useState } from 'react'
import { BookOpen, Award, CheckSquare, Layers, FileText, ChevronRight, ChevronDown } from 'lucide-react'

const WEEKS = [
  {
    week: 1,
    title: 'Introduction & SDLC',
    topics: ['Course structure and grading', 'SDLC overview', 'System overview (ILES)', 'Git workflow and branching'],
    assignment: 'Form teams (3–5), Draft problem statement and scope',
    programming: 'Initialize Django backend, Initialize React frontend, Setup Git repository with branches',
    reading: 'Pro Git (Ch. 1–3), Django Tutorial Part 1, React Getting Started Guide'
  },
  {
    week: 2,
    title: 'Requirements Engineering',
    topics: ['Writing user stories', 'Functional vs non-functional requirements', 'Identifying workflow states'],
    assignment: 'Submit complete user stories for all roles, Define workflow states (Draft, Submitted, Reviewed, Approved)',
    programming: 'Create Django models (CustomUser, InternshipPlacement, WeeklyLog, EvaluationCriteria, Evaluation)',
    reading: 'Django Models Documentation, DRF Quickstart Guide'
  },
  {
    week: 3,
    title: 'Database Design & ERD',
    topics: ['ERD design principles', 'Relationships (1–M, M–M)', 'Data constraints and normalization'],
    assignment: 'Submit ERD, Submit workflow state diagram',
    programming: 'Implement relationships in models, Configure PostgreSQL, Apply constraints (unique, required, defaults)',
    reading: 'Django ORM Documentation, Database Normalization Basics'
  },
  {
    week: 4,
    title: 'Authentication & RBAC',
    topics: ['Django authentication', 'Custom user model', 'DRF permissions', 'React protected routes'],
    assignment: 'Implement role-based login, Create dashboards per role',
    programming: 'Secure API endpoints, Implement React route guards',
    reading: 'Django Auth Docs, DRF Permissions Guide, React Router Docs'
  },
  {
    week: 5,
    title: 'Internship Placement Module',
    topics: ['Date validation', 'Avoiding overlapping placements', 'Data integrity'],
    assignment: 'Implement internship assignment logic, Prevent conflicting date ranges',
    programming: 'Placement APIs, Validation rules, Placement UI',
    reading: 'Django Validators, DRF Serializers'
  },
  {
    week: 6,
    title: 'Weekly Logbook Module',
    topics: ['Form validation', 'Deadline enforcement', 'Draft vs Submitted state'],
    assignment: 'Implement weekly log submission',
    programming: 'Create/edit log endpoints, Lock editing after approval, Enforce submission deadlines',
    reading: 'React Forms Documentation, Django Model Methods'
  },
  {
    week: 7,
    title: 'Supervisor Review Workflow',
    topics: ['State transitions', 'Audit trail logging', 'Prevent invalid transitions'],
    assignment: 'Implement review interface, Store review comments',
    programming: 'Enforce valid state changes, Track status history',
    reading: 'Django Signals, DRF ViewSets'
  },
  {
    week: 8,
    title: 'Midterm Prototype Presentation',
    topics: ['Integration testing', 'Debugging multi-role systems'],
    assignment: 'Demonstrate: Authentication, Weekly workflow, Supervisor review, Basic dashboards',
    programming: 'Fix integration bugs, Refactor for clarity',
    reading: 'Debugging Django Apps, React DevTools Guide'
  },
  {
    week: 9,
    title: 'Evaluation & Score Computation',
    topics: ['Weighted scoring formulas', 'Prevent duplicate evaluations', 'Data validation'],
    assignment: 'Implement scoring logic (e.g., 40% + 30% + 30%)',
    programming: 'Auto-calculate total score, Store computed grade, Prevent double submission',
    reading: 'Python Numeric Operations, Django Model Save Overrides'
  },
  {
    week: 10,
    title: 'Dashboards & Aggregation',
    topics: ['Aggregation queries', 'Filtering and sorting', 'Data visualization'],
    assignment: 'Build: Student progress dashboard, Supervisor pending reviews, Admin statistics dashboard',
    programming: 'Use Django aggregation, Implement charts in React',
    reading: 'Django Aggregation Docs, Recharts Documentation'
  }
]

export default function WeeklyCurriculum() {
  const [expandedWeek, setExpandedWeek] = useState(1)

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Weekly breakdown & Curriculum</h1>
          <p className="page-subtitle">Detailed 10-week syllabus covering concepts, assignments, and tasks</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {WEEKS.map((w) => {
          const isExpanded = expandedWeek === w.week
          return (
            <div
              key={w.week}
              className="card"
              style={{
                padding: '0',
                overflow: 'hidden',
                borderColor: isExpanded ? 'var(--accent-blue)' : 'var(--border-color)'
              }}
            >
              {/* Accordion Header */}
              <button
                onClick={() => setExpandedWeek(isExpanded ? null : w.week)}
                style={{
                  width: '100%',
                  background: isExpanded ? 'rgba(59,130,246,0.06)' : 'none',
                  border: 'none',
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'left',
                  color: '#fff',
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: isExpanded ? 'var(--gradient-blue)' : 'var(--bg-input)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    color: '#fff',
                    border: '1px solid var(--border-color)'
                  }}>
                    {w.week}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 700 }}>{w.title}</h3>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Week {w.week} Syllabus</span>
                  </div>
                </div>
                {isExpanded ? <ChevronDown size={20} className="text-muted" /> : <ChevronRight size={20} className="text-muted" />}
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div style={{ padding: '24px', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                  {/* Left Column: Topics & Readings */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '10px' }}>
                        <Layers size={16} style={{ color: 'var(--accent-blue)' }} /> Lecture Topics
                      </h4>
                      <ul style={{ paddingLeft: '18px', fontSize: '13.5px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {w.topics.map((topic, i) => <li key={i}>{topic}</li>)}
                      </ul>
                    </div>

                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '10px' }}>
                        <BookOpen size={16} style={{ color: 'var(--accent-teal)' }} /> Recommended Reading
                      </h4>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '10px 14px', background: 'rgba(59,130,246,0.03)', borderRadius: '6px', border: '1px solid rgba(59,130,246,0.06)' }}>
                        {w.reading}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Assignments & Tasks */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '10px' }}>
                        <FileText size={16} style={{ color: 'var(--accent-amber)' }} /> Deliverable Assignment
                      </h4>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '10px 14px', background: 'rgba(245,158,11,0.03)', borderRadius: '6px', border: '1px solid rgba(245,158,11,0.06)' }}>
                        {w.assignment}
                      </div>
                    </div>

                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '10px' }}>
                        <CheckSquare size={16} style={{ color: 'var(--accent-purple)' }} /> Programming & Implementation Task
                      </h4>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '10px 14px', background: 'rgba(139,92,246,0.03)', borderRadius: '6px', border: '1px solid rgba(139,92,246,0.06)' }}>
                        {w.programming}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
