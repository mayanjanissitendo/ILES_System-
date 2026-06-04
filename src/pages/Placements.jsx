import { useState } from 'react'
import { Plus, Check, AlertTriangle, Calendar, Building, Briefcase } from 'lucide-react'

const INITIAL_PLACEMENTS = [
  {
    id: 1,
    student: 'Alex Mercer',
    company: 'ByteTech Solutions Ltd',
    title: 'Software Engineering Intern',
    supervisor: 'Sarah Jenkins',
    startDate: '2026-05-01',
    endDate: '2026-07-24',
    status: 'active'
  },
  {
    id: 2,
    student: 'John Doe',
    company: 'Nova Systems',
    title: 'QA Engineer Intern',
    supervisor: 'Mark Rylance',
    startDate: '2026-06-01',
    endDate: '2026-08-15',
    status: 'active'
  },
  {
    id: 3,
    student: 'Jane Smith',
    company: 'PixelForge Studios',
    title: 'UI/UX Design Intern',
    supervisor: 'Helen Mirren',
    startDate: '2026-04-15',
    endDate: '2026-07-10',
    status: 'active'
  }
]

export default function Placements({ user }) {
  const isAdmin = user?.role === 'admin'
  const [placements, setPlacements] = useState(INITIAL_PLACEMENTS)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Form State
  const [student, setStudent] = useState('')
  const [company, setCompany] = useState('')
  const [title, setTitle] = useState('')
  const [supervisor, setSupervisor] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [validationError, setValidationError] = useState('')

  const handleCreatePlacement = (e) => {
    e.preventDefault()

    // 1. Date Validation
    if (new Date(startDate) >= new Date(endDate)) {
      setValidationError('Start date must be strictly before the end date.')
      return
    }

    // 2. Overlap Check (Mock validation for active student placements)
    const hasOverlap = placements.some(
      (p) =>
        p.student.toLowerCase() === student.toLowerCase() &&
        p.status === 'active' &&
        ((new Date(startDate) >= new Date(p.startDate) && new Date(startDate) <= new Date(p.endDate)) ||
          (new Date(endDate) >= new Date(p.startDate) && new Date(endDate) <= new Date(p.endDate)))
    )

    if (hasOverlap) {
      setValidationError(`Conflict detected: ${student} already has an active placement during this date range.`)
      return
    }

    const newPlacement = {
      id: placements.length + 1,
      student,
      company,
      title,
      supervisor,
      startDate,
      endDate,
      status: 'active'
    }

    setPlacements([...placements, newPlacement])
    setIsModalOpen(false)
    setValidationError('')

    // Reset Form
    setStudent('')
    setCompany('')
    setTitle('')
    setSupervisor('')
    setStartDate('')
    setEndDate('')
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Internship Placements</h1>
          <p className="page-subtitle">Manage and assign students to industry organizations</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} id="add-placement-btn">
            <Plus size={16} /> New Placement
          </button>
        )}
      </div>

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student Intern</th>
                <th>Company</th>
                <th>Role Title</th>
                <th>Supervisor</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {placements.map((placement) => (
                <tr key={placement.id}>
                  <td style={{ fontWeight: 600, color: '#fff' }}>{placement.student}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Building size={14} className="text-muted" />
                      {placement.company}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Briefcase size={14} className="text-muted" />
                      {placement.title}
                    </div>
                  </td>
                  <td>{placement.supervisor}</td>
                  <td>{placement.startDate}</td>
                  <td>{placement.endDate}</td>
                  <td>
                    <span className={`badge ${placement.status}`}>
                      {placement.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">Create Internship Placement</h2>
            <form onSubmit={handleCreatePlacement}>
              {validationError && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  color: 'var(--accent-red)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  padding: '12px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <AlertTriangle size={16} />
                  {validationError}
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="student">Student Name</label>
                <input
                  type="text"
                  id="student"
                  className="form-input"
                  placeholder="e.g. Alex Mercer"
                  value={student}
                  onChange={(e) => setStudent(e.target.value)}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    className="form-input"
                    placeholder="e.g. ByteTech Solutions"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="title">Job Title</label>
                  <input
                    type="text"
                    id="title"
                    className="form-input"
                    placeholder="e.g. Software Engineer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="supervisor">Workplace Supervisor</label>
                <input
                  type="text"
                  id="supervisor"
                  className="form-input"
                  placeholder="e.g. Sarah Jenkins"
                  value={supervisor}
                  onChange={(e) => setSupervisor(e.target.value)}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="start-date">Start Date</label>
                  <input
                    type="date"
                    id="start-date"
                    className="form-input"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="end-date">End Date</label>
                  <input
                    type="date"
                    id="end-date"
                    className="form-input"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setIsModalOpen(false)
                  setValidationError('')
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" id="save-placement-btn">
                  Assign Placement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
