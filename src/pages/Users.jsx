import { useState } from 'react'
import { Plus, ShieldAlert, UserPlus, CheckCircle, ShieldCheck } from 'lucide-react'

const INITIAL_USERS = [
  { id: 1, name: 'Alex Mercer', email: 'alex.mercer@iles.edu', role: 'student', status: 'active', department: 'Computer Science' },
  { id: 2, name: 'Sarah Jenkins', email: 'sarah.jenkins@bytetech.com', role: 'supervisor', status: 'active', department: 'Software Engineering' },
  { id: 3, name: 'Dr. Robert Chen', email: 'robert.chen@iles.edu', role: 'academic', status: 'active', department: 'Computer Science' },
  { id: 4, name: 'Elena Rostova', email: 'elena.rostova@iles.edu', role: 'admin', status: 'active', department: 'IT Operations' }
]

export default function Users({ user }) {
  const isAdmin = user?.role === 'admin'
  const [users, setUsers] = useState(INITIAL_USERS)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Form State
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedRole, setSelectedRole] = useState('student')
  const [department, setDepartment] = useState('')

  const handleAddUser = (e) => {
    e.preventDefault()

    if (!isAdmin) {
      alert("Unauthorized: Only Administrators can create new accounts.")
      return
    }

    const newUser = {
      id: users.length + 1,
      name,
      email,
      role: selectedRole,
      status: 'active',
      department
    }

    setUsers([...users, newUser])
    setIsModalOpen(false)

    // Reset Form
    setName('')
    setEmail('')
    setSelectedRole('student')
    setDepartment('')
  }

  const toggleUserStatus = (userId) => {
    if (!isAdmin) {
      alert("Unauthorized: Only Administrators can edit user statuses.")
      return
    }
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u))
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">User & Role Management</h1>
          <p className="page-subtitle">Configure accounts, assign roles, and administer system access controls</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} id="add-user-btn">
            <Plus size={16} /> Add User Account
          </button>
        )}
      </div>

      {!isAdmin && (
        <div style={{
          background: 'rgba(59, 130, 246, 0.05)',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-color)',
          padding: '16px',
          borderRadius: '12px',
          marginBottom: '20px',
          fontSize: '13.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <ShieldAlert size={18} style={{ color: 'var(--accent-blue)' }} />
          <span>Role-Based Access: You are viewing this page as a read-only user. Administrator status is required to modify accounts.</span>
        </div>
      )}

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Role Designation</th>
                <th>Department / Unit</th>
                <th>Status</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600, color: '#fff' }}>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge" style={{
                      background: u.role === 'admin' ? 'rgba(239, 68, 68, 0.15)' :
                                  u.role === 'academic' ? 'rgba(139, 92, 246, 0.15)' :
                                  u.role === 'supervisor' ? 'rgba(245, 158, 11, 0.15)' :
                                  'rgba(59, 130, 246, 0.15)',
                      color: u.role === 'admin' ? '#f87171' :
                             u.role === 'academic' ? '#c084fc' :
                             u.role === 'supervisor' ? '#fbbf24' :
                             '#60a5fa',
                    }}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                  <td>{u.department}</td>
                  <td>
                    <span className={`badge ${u.status}`}>
                      {u.status.toUpperCase()}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => toggleUserStatus(u.id)}
                        id={`toggle-user-${u.id}`}
                      >
                        {u.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserPlus size={20} /> Create New Account
            </h2>
            <form onSubmit={handleAddUser}>
              <div className="form-group">
                <label className="form-label" htmlFor="user-name">Full Name</label>
                <input
                  type="text"
                  id="user-name"
                  className="form-input"
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="user-email">Email Address</label>
                <input
                  type="email"
                  id="user-email"
                  className="form-input"
                  placeholder="e.g. john.doe@iles.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="user-role">Assigned Role</label>
                  <select
                    id="user-role"
                    className="form-input"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                  >
                    <option value="student">Student Intern</option>
                    <option value="supervisor">Workplace Supervisor</option>
                    <option value="academic">Academic Supervisor</option>
                    <option value="admin">System Admin</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="user-dept">Department</label>
                  <input
                    type="text"
                    id="user-dept"
                    className="form-input"
                    placeholder="e.g. Computer Science"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" id="save-user-btn">
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
