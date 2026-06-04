import { useState } from 'react'
import { GraduationCap, Shield, User, Award, Briefcase, Lock } from 'lucide-react'
import './Login.css'

const ROLES = [
  { id: 'student', label: 'Student Intern', icon: User, desc: 'Submit weekly logs and view placements' },
  { id: 'supervisor', label: 'Workplace Supervisor', icon: Briefcase, desc: 'Review logbooks and evaluate performance' },
  { id: 'academic', label: 'Academic Supervisor', icon: Award, desc: 'Manage grades and overall assessments' },
  { id: 'admin', label: 'Internship Admin', icon: Shield, desc: 'System configuration and user roles' }
]

export default function Login({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState('student')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // Simplified login for prototype demo
    const nameMap = {
      student: 'Alex Mercer',
      supervisor: 'Sarah Jenkins',
      academic: 'Dr. Robert Chen',
      admin: 'Elena Rostova'
    }
    onLogin({
      role: selectedRole,
      name: nameMap[selectedRole] || 'User',
      email: `${selectedRole}@iles.edu`
    })
  }

  return (
    <div className="login-container">
      <div className="login-bg-glow"></div>
      <div className="login-box slide-up">
        <div className="login-header">
          <div className="login-logo">
            <GraduationCap size={36} />
          </div>
          <h1>ILES</h1>
          <p>Internship Logging & Evaluation System</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="role-selector-grid">
            {ROLES.map((role) => {
              const Icon = role.icon
              const isSelected = selectedRole === role.id
              return (
                <button
                  key={role.id}
                  type="button"
                  className={`role-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <Icon size={20} className="role-card-icon" />
                  <span className="role-card-label">{role.label}</span>
                </button>
              )
            })}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="username">Username / Email</label>
            <input
              type="text"
              id="username"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. alex.mercer@iles.edu"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                type="password"
                id="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <Lock size={16} className="pw-icon" />
            </div>
          </div>

          <button type="submit" className="btn btn-primary login-submit-btn">
            Sign In as {ROLES.find(r => r.id === selectedRole)?.label}
          </button>
        </form>
      </div>
    </div>
  )
}
