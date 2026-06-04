import { useState } from 'react'
import { FileText, Save, Send, Lock, Plus, Calendar, AlertTriangle } from 'lucide-react'

const INITIAL_LOGS = [
  {
    id: 1,
    week: 1,
    topics: 'Course structure and grading, SDLC overview, System overview (ILES)',
    content: 'Introduced to the ILES platform requirements. Discussed SDLC methodologies and git workflow.',
    status: 'approved',
    submittedAt: '2026-05-07',
    deadline: '2026-05-08',
    comments: 'Excellent summary, Alex.'
  },
  {
    id: 2,
    week: 2,
    topics: 'Writing user stories, Functional vs non-functional requirements',
    content: 'Gathered functional and non-functional requirements for ILES. Created initial user stories.',
    status: 'approved',
    submittedAt: '2026-05-14',
    deadline: '2026-05-15',
    comments: 'Well structured requirements mapping.'
  },
  {
    id: 3,
    week: 3,
    topics: 'ERD design principles, Relationships (1-M, M-M)',
    content: 'Drafted ERD for the custom user models and placement relationships. Normalized DB schema to 3NF.',
    status: 'approved',
    submittedAt: '2026-05-21',
    deadline: '2026-05-22',
    comments: 'Database normalization looks solid.'
  },
  {
    id: 4,
    week: 4,
    topics: 'Django authentication, Custom user model, DRF permissions',
    content: 'Implemented CustomUser model inheriting from AbstractUser. Secured API endpoints.',
    status: 'submitted',
    submittedAt: '2026-05-28',
    deadline: '2026-05-29',
    comments: ''
  },
  {
    id: 5,
    week: 5,
    topics: 'Placement APIs, Validation rules, Placement UI',
    content: 'Currently working on the date overlapping validations and placement assignments.',
    status: 'draft',
    submittedAt: '',
    deadline: '2026-06-05',
    comments: ''
  }
]

export default function Logbook({ user }) {
  const isStudent = user?.role === 'student'
  const [logs, setLogs] = useState(INITIAL_LOGS)
  const [activeLog, setActiveLog] = useState(null)

  // Edit fields
  const [editContent, setEditContent] = useState('')
  const [editTopics, setEditTopics] = useState('')

  const handleEdit = (log) => {
    setActiveLog(log)
    setEditContent(log.content)
    setEditTopics(log.topics)
  }

  const handleSaveDraft = () => {
    setLogs(logs.map(l => l.id === activeLog.id ? { ...l, content: editContent, topics: editTopics } : l))
    setActiveLog(null)
  }

  const handleSubmitLog = (logId) => {
    // Deadline check
    const log = logs.find(l => l.id === logId)
    if (new Date() > new Date(log.deadline)) {
      alert("Submission failed: The deadline for this log has passed.")
      return
    }

    setLogs(logs.map(l => l.id === logId ? {
      ...l,
      content: l.id === activeLog?.id ? editContent : l.content,
      topics: l.id === activeLog?.id ? editTopics : l.topics,
      status: 'submitted',
      submittedAt: new Date().toISOString().split('T')[0]
    } : l))
    setActiveLog(null)
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Weekly Logbooks</h1>
          <p className="page-subtitle">Track your weekly activities, accomplishments, and supervisor feedback</p>
        </div>
      </div>

      <div className="grid-3">
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Logbook Weeks</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {logs.map((log) => (
              <button
                key={log.id}
                onClick={() => handleEdit(log)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  width: '100%',
                  padding: '12px 16px',
                  background: activeLog?.id === log.id ? 'rgba(59,130,246,0.12)' : 'var(--bg-input)',
                  border: '1px solid',
                  borderColor: activeLog?.id === log.id ? 'var(--accent-blue)' : 'var(--border-color)',
                  borderRadius: '8px',
                  textAlign: 'left',
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>Week {log.week}</span>
                  <span className={`badge ${log.status}`}>{log.status.toUpperCase()}</span>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} />
                  Deadline: {log.deadline}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          {activeLog ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Week {activeLog.week} Log Entry</h3>
                {activeLog.status === 'approved' && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontSize: '13px' }}>
                    <Lock size={14} /> Editing Locked (Approved)
                  </span>
                )}
              </div>

              {new Date() > new Date(activeLog.deadline) && activeLog.status === 'draft' && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  color: 'var(--accent-red)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  padding: '12px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <AlertTriangle size={16} />
                  Submission Locked: The deadline for this week has passed.
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Topics Covered</label>
                <input
                  type="text"
                  className="form-input"
                  value={editTopics}
                  onChange={(e) => setEditTopics(e.target.value)}
                  disabled={activeLog.status === 'approved' || activeLog.status === 'submitted' || (new Date() > new Date(activeLog.deadline) && activeLog.status === 'draft')}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Weekly Summary & Reflection</label>
                <textarea
                  className="form-input"
                  style={{ minHeight: '160px', resize: 'vertical' }}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  disabled={activeLog.status === 'approved' || activeLog.status === 'submitted' || (new Date() > new Date(activeLog.deadline) && activeLog.status === 'draft')}
                />
              </div>

              {activeLog.comments && (
                <div style={{ background: 'rgba(59,130,246,0.06)', borderLeft: '3px solid var(--accent-blue)', padding: '12px 16px', borderRadius: '4px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Supervisor Comments</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{activeLog.comments}</div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setActiveLog(null)}>
                  Close
                </button>
                {activeLog.status === 'draft' && new Date() <= new Date(activeLog.deadline) && (
                  <>
                    <button className="btn btn-secondary" onClick={handleSaveDraft} id="save-draft-btn">
                      <Save size={14} /> Save Draft
                    </button>
                    <button className="btn btn-primary" onClick={() => handleSubmitLog(activeLog.id)} id="submit-log-btn">
                      <Send size={14} /> Submit Logbook
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', color: 'var(--text-muted)' }}>
              <FileText size={48} style={{ marginBottom: '16px' }} />
              <p>Select a week from the list to view, edit, or submit your log entry.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
