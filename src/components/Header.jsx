import { Bell, Search, LogOut, Menu } from 'lucide-react'
import './Header.css'

export default function Header({ user, setUser, onToggleSidebar }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onToggleSidebar} id="menu-toggle">
          <Menu size={20} />
        </button>
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search anything..." className="search-input" id="global-search" />
        </div>
      </div>
      <div className="header-right">
        <button className="header-icon-btn" id="notifications-btn">
          <Bell size={18} />
          <span className="notif-dot"></span>
        </button>
        <div className="header-user">
          <div className="header-avatar">{user?.name?.charAt(0) || 'U'}</div>
          <span className="header-username">{user?.name || 'User'}</span>
        </div>
        <button className="header-icon-btn logout-btn" onClick={() => setUser(null)} id="logout-btn">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  )
}
