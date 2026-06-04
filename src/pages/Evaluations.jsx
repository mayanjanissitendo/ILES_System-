import { useState } from 'react'
import { Award, AlertCircle, CheckCircle, Calculator } from 'lucide-react'

const INITIAL_EVALUATIONS = [
  {
    studentId: 'alex',
    studentName: 'Alex Mercer',
    supervisorScore: 88,
    academicScore: 92,
    logbookScore: 85,
    totalScore: 88.3,
    grade: 'B',
    submitted: true
  },
  {
    studentId: 'john',
    studentName: 'John Doe',
    supervisorScore: 0,
    academicScore: 0,
    logbookScore: 0,
    totalScore: 0,
    grade: '',
    submitted: false
  }
]

export default function Evaluations({ user }) {
  const isEvaluator = user?.role === 'academic' || user?.role === 'supervisor' || user?.role === 'admin'
  const [evaluations, setEvaluations] = useState(INITIAL_EVALUATIONS)
  const [selectedStudentId, setSelectedStudentId] = useState('john')

  // Form State
  const [supervisorScore, setSupervisorScore] = useState(0)
  const [academicScore, setAcademicScore] = useState(0)
  const [logbookScore, setLogbookScore] = useState(0)

  const selectedStudent = evaluations.find(e => e.studentId === selectedStudentId)

  // Weighted score calculation
  const computedTotal = (supervisorScore * 0.40) + (academicScore * 0.30) + (logbookScore * 0.30)

  const calculateGrade = (score) => {
    if (score >= 90) return 'A'
    if (score >= 80) return 'B'
    if (score >= 70) return 'C'
    if (score >= 60) return 'D'
    return 'F'
  }

  const handleEvaluationSubmit = (e) => {
    e.preventDefault()

    if (selectedStudent.submitted) {
      alert("Error: Evaluation already submitted for this student. Double submissions are prevented.")
      return
    }

    // Score validation
    if (
      supervisorScore < 0 || supervisorScore > 100 ||
      academicScore < 0 || academicScore > 100 ||
      logbookScore < 0 || logbookScore > 100
    ) {
      alert("Invalid scores: Scores must be between 0 and 100.")
      return
    }

    const total = parseFloat(computedTotal.toFixed(1))
    const grade = calculateGrade(total)

    setEvaluations(evaluations.map(student => {
      if (student.studentId === selectedStudentId) {
        return {
          ...student,
          supervisorScore,
          academicScore,
          logbookScore,
          totalScore: total,
          grade,
          submitted: true
        }
      }
      return student
    }))

    // Reset scores
    setSupervisorScore(0)
    setAcademicScore(0)
    setLogbookScore(0)
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Evaluation & Weighted Score Computation</h1>
          <p className="page-subtitle">Compute academic grades based on supervisor evaluation (40%), academic score (30%), and logbook review (30%)</p>
        </div>
      </div>

      <div className="grid-2">
        {/* Left Side: Input Form */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calculator size={18} /> Evaluation Form
          </h3>

          <div className="form-group">
            <label className="form-label" htmlFor="student-select">Select Student Intern</label>
            <select
              id="student-select"
              className="form-input"
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value)
                setSupervisorScore(0)
                setAcademicScore(0)
                setLogbookScore(0)
              }}
            >
              {evaluations.map(e => (
                <option key={e.studentId} value={e.studentId}>
                  {e.studentName} {e.submitted ? '(Evaluated)' : '(Pending)'}
                </option>
              ))}
            </select>
          </div>

          {selectedStudent?.submitted ? (
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              color: 'var(--accent-green)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              padding: '16px',
              borderRadius: '12px',
              marginTop: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '10px' }}>
                <CheckCircle size={18} /> Double Submission Prevented
              </div>
              <p style={{ fontSize: '13.5px', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                This intern has already been evaluated. To guarantee academic integrity and prevent duplicate records, the grade has been finalized.
              </p>
            </div>
          ) : (
            <form onSubmit={handleEvaluationSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="supervisor-score">Workplace Supervisor Rating (40% Weight)</label>
                <input
                  type="number"
                  id="supervisor-score"
                  className="form-input"
                  min="0"
                  max="100"
                  placeholder="Score out of 100"
                  value={supervisorScore || ''}
                  onChange={(e) => setSupervisorScore(Number(e.target.value))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="academic-score">Academic Supervisor Assessment (30% Weight)</label>
                <input
                  type="number"
                  id="academic-score"
                  className="form-input"
                  min="0"
                  max="100"
                  placeholder="Score out of 100"
                  value={academicScore || ''}
                  onChange={(e) => setAcademicScore(Number(e.target.value))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="logbook-score">Logbooks & Presentation (30% Weight)</label>
                <input
                  type="number"
                  id="logbook-score"
                  className="form-input"
                  min="0"
                  max="100"
                  placeholder="Score out of 100"
                  value={logbookScore || ''}
                  onChange={(e) => setLogbookScore(Number(e.target.value))}
                  required
                />
              </div>

              <div style={{
                background: 'rgba(59, 130, 246, 0.06)',
                border: '1px dashed var(--border-color)',
                padding: '16px',
                borderRadius: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Computed Total Score:</span>
                  <span style={{ fontWeight: 700, color: '#fff' }}>{computedTotal.toFixed(1)}%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Calculated Grade Letter:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-blue)' }}>{calculateGrade(computedTotal)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} id="submit-evaluation-btn">
                Submit & Finalize Grade
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Grade Breakdown & Records */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} /> Finalized Evaluation Records
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {evaluations.map(e => (
              <div
                key={e.studentId}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '16px',
                  background: e.submitted ? 'rgba(59,130,246,0.04)' : 'rgba(255,255,255,0.01)',
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#fff', fontSize: '15px' }}>{e.studentName}</span>
                  <span className={`badge ${e.submitted ? 'approved' : 'draft'}`}>
                    {e.submitted ? 'COMPLETED' : 'PENDING'}
                  </span>
                </div>

                {e.submitted ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', fontSize: '13px' }}>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Supervisor (40%)</div>
                      <div style={{ fontWeight: 600, color: '#fff', marginTop: '2px' }}>{e.supervisorScore}%</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Academic (30%)</div>
                      <div style={{ fontWeight: 600, color: '#fff', marginTop: '2px' }}>{e.academicScore}%</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Logbooks (30%)</div>
                      <div style={{ fontWeight: 600, color: '#fff', marginTop: '2px' }}>{e.logbookScore}%</div>
                    </div>
                    <div style={{ gridColumn: 'span 3', borderTop: '1px solid rgba(59,130,246,0.08)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Final Aggregated Mark:</span>
                      <span style={{ fontWeight: 800, color: 'var(--accent-teal)', fontSize: '16px' }}>{e.totalScore}% (Grade {e.grade})</span>
                    </div>
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Evaluation forms and grades are not yet submitted.</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
