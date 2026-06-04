import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Placements from './pages/Placements'
import Logbook from './pages/Logbook'
import Reviews from './pages/Reviews'
import Evaluations from './pages/Evaluations'
import WeeklyCurriculum from './pages/WeeklyCurriculum'
import Users from './pages/Users'
import Reports from './pages/Reports'

function AppLayout({ user, setUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  return (
    <div className="app-layout">
      <Sidebar user={user} isOpen={sidebarOpen} />
      <div className="main-content">
        <Header user={user} setUser={setUser} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div className="page-container slide-up">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/placements" element={<Placements user={user} />} />
            <Route path="/logbook" element={<Logbook user={user} />} />
            <Route path="/reviews" element={<Reviews user={user} />} />
            <Route path="/evaluations" element={<Evaluations user={user} />} />
            <Route path="/curriculum" element={<WeeklyCurriculum />} />
            <Route path="/users" element={<Users user={user} />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(null)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  return <AppLayout user={user} setUser={setUser} />
}
