import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, BookOpen, ClipboardCheck,
  GraduationCap, Calendar, BarChart3, Briefcase, Award
} from 'lucide-react'
import './Sidebar.css'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/placements', icon: Briefcase, label: 'Placements' },
  { path: '/logbook', icon: BookOpen, label: 'Weekly Logbook' },
  { path: '/reviews', icon: ClipboardCheck, label: 'Reviews' },
  { path: '/evaluations', icon: Award, label: 'Evaluations' },
  { path: '/curriculum', icon: Calendar, label: 'Curriculum' },
  { path: '/users', icon: Users, label: 'User Management' },
  { path: '/reports', icon: BarChart3, label: 'Reports' },
]

export default function Sidebar({ user, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={24} />
        </div>
        <div className="brand-text">
          <span className="brand-name">ILES</span>
          <span className="brand-sub">Internship System</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'User'}</span>
            <span className="user-role">{user?.role || 'Student'}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
