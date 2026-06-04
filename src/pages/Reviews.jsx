import { useState } from 'react'
import { Check, X, History, User, MessageSquare, AlertCircle } from 'lucide-react'

const INITIAL_REVIEWS = [
  {
    id: 1,
    student: 'Alex Mercer',
    week: 4,
    topics: 'Django authentication, Custom user model, DRF permissions',
    content: 'Implemented CustomUser model inheriting from AbstractUser. Secured API endpoints with Custom permission classes. Configured React route guards on the frontend.',
    status: 'submitted',
    history: [
      { status: 'draft', time: '2026-05-27 10:14:00', actor: 'Alex Mercer (Student)' },
      { status: 'submitted', time: '2026-05-28 14:30:00', actor: 'Alex Mercer (Student)' }
    ]
  },
  {
    id: 2,
    student: 'John Doe',
    week: 3,
    topics: 'ERD design principles, Relationships (1-M, M-M)',
    content: 'Completed the Entity Relationship Diagram. Configured relationships in models.py and normalized fields.',
    status: 'submitted',
    history: [
      { status: 'draft', time: '2026-05-20 09:00:00', actor: 'John Doe (Student)' },
      { status: 'submitted', time: '2026-05-21 16:45:00', actor: 'John Doe (Student)' }
    ]
  }
]

export default function Reviews({ user }) {
  const isSupervisor = user?.role === 'supervisor' || user?.role === 'admin'
  const [reviews, setReviews] = useState(INITIAL_REVIEWS)
  const [activeReview, setActiveReview] = useState(null)
  const [comments, setComments] = useState('')

  const handleStateTransition = (reviewId, newStatus) => {
    if (!isSupervisor) {
      alert("Unauthorized: Only Workplace Supervisors or Administrators can transition review states.")
      return
    }

    // Validate transition
    const currentReview = reviews.find(r => r.id === reviewId)
    if (currentReview.status !== 'submitted') {
      alert(`Invalid transition: Cannot transition from ${currentReview.status} to ${newStatus}. Log must be in 'submitted' state.`)
      return
    }

    const newHistoryItem = {
      status: newStatus,
      time: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: `${user.name} (${user.role === 'admin' ? 'Administrator' : 'Supervisor'})`
    }

    setReviews(reviews.map(r => {
      if (r.id === reviewId) {
        return {
          ...r,
          status: newStatus,
          history: [...r.history, newHistoryItem]
        }
      }
      return r
    }))

    // Reset active view
    setActiveReview(null)
    setComments('')
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Supervisor Review Workflow</h1>
          <p className="page-subtitle">Approve or reject weekly logbook submissions and check transition history</p>
        </div>
      </div>

      <div className="grid-3">
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Submitted Logbooks</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {reviews.filter(r => r.status === 'submitted').map((review) => (
              <button
                key={review.id}
                onClick={() => {
                  setActiveReview(review)
                  setComments('')
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  width: '100%',
                  padding: '14px 16px',
                  background: activeReview?.id === review.id ? 'rgba(59,130,246,0.12)' : 'var(--bg-input)',
                  border: '1px solid',
                  borderColor: activeReview?.id === review.id ? 'var(--accent-blue)' : 'var(--border-color)',
                  borderRadius: '8px',
                  textAlign: 'left',
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>Week {review.week}</span>
                  <span className="badge pending">SUBMITTED</span>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={14} />
                  {review.student}
                </div>
              </button>
            ))}

            {reviews.filter(r => r.status === 'submitted').length === 0 && (
              <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)' }}>
                No pending logbooks to review.
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          {activeReview ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Reviewing Week {activeReview.week} Log</h3>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Student: {activeReview.student}</span>
                </div>
                <span className="badge pending">PENDING REVIEW</span>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Topics Covered</h4>
                <div style={{ padding: '12px', background: 'rgba(59,130,246,0.04)', borderRadius: '6px', border: '1px solid var(--border-color)', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {activeReview.topics}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Weekly Reflection</h4>
                <div style={{ padding: '16px', background: 'rgba(59,130,246,0.04)', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '14px', lineHeight: '1.6', color: 'var(--text-primary)' }}>
                  {activeReview.content}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MessageSquare size={14} /> Supervisor Feedback Comments
                </label>
                <textarea
                  className="form-input"
                  style={{ minHeight: '80px', resize: 'vertical' }}
                  placeholder="Provide comments or guidance for the student..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
              </div>

              {/* Transition Audit History */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '10px' }}>
                  <History size={14} /> Status Transition History
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '8px', borderLeft: '2px solid rgba(59,130,246,0.15)' }}>
                  {activeReview.history.map((h, idx) => (
                    <div key={idx} style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <div>
                        Transitioned to <span style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{h.status.toUpperCase()}</span>
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
                        by {h.actor} at {h.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleStateTransition(activeReview.id, 'rejected')}
                  id="reject-log-btn"
                >
                  <X size={14} /> Reject & Return
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => handleStateTransition(activeReview.id, 'approved')}
                  id="approve-log-btn"
                >
                  <Check size={14} /> Approve Logbook
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', color: 'var(--text-muted)' }}>
              <AlertCircle size={48} style={{ marginBottom: '16px' }} />
              <p>Select a pending logbook from the sidebar to start reviewing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
