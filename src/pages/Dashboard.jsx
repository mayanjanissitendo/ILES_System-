import {
  FileText, CheckCircle, Clock, AlertCircle,
  Briefcase, TrendingUp, Users, Award
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts'

// Mock Data for Charts
const performanceData = [
  { week: 'Wk 1', technical: 85, communication: 78, initiative: 80 },
  { week: 'Wk 2', technical: 88, communication: 82, initiative: 85 },
  { week: 'Wk 3', technical: 90, communication: 85, initiative: 88 },
  { week: 'Wk 4', technical: 92, communication: 87, initiative: 90 },
  { week: 'Wk 5', technical: 95, communication: 90, initiative: 92 },
]

const adminStatsData = [
  { name: 'Students', count: 48 },
  { name: 'Supervisors', count: 12 },
  { name: 'Academics', count: 6 },
  { name: 'Placements', count: 45 }
]

export default function Dashboard({ user }) {
  const role = user?.role || 'student'

  const renderStudentDashboard = () => (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><FileText size={20} /></div>
          <div className="stat-value">5 / 10</div>
          <div className="stat-label">Weeks Logged</div>
          <div className="stat-change up">Wk 6 due in 2 days</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><CheckCircle size={20} /></div>
          <div className="stat-value">4</div>
          <div className="stat-label">Logs Approved</div>
          <div className="stat-change up">+1 approved today</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-icon"><Clock size={20} /></div>
          <div className="stat-value">1</div>
          <div className="stat-label">Pending Review</div>
          <div className="stat-change">Submitted yesterday</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><Award size={20} /></div>
          <div className="stat-value">88.5%</div>
          <div className="stat-label">Midterm Score</div>
          <div className="stat-change up">Exceeds requirements</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Performance Progress</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorTech" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[60, 100]} />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Area type="monotone" dataKey="technical" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTech)" name="Technical Skills" />
                <Area type="monotone" dataKey="communication" stroke="#06b6d4" fillOpacity={1} fill="url(#colorComm)" name="Communication" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Current Placement Details</h3>
            <div style={{ background: 'rgba(59,130,246,0.05)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(59,130,246,0.1)', marginBottom: '16px' }}>
              <div style={{ fontWeight: 600, fontSize: '15px', color: '#fff', marginBottom: '4px' }}>Software Engineering Intern</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>ByteTech Solutions Ltd</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)' }}>
                <span>Start: May 01, 2026</span>
                <span>End: Jul 24, 2026</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Workplace Supervisor:</span>
                <span style={{ fontWeight: 500, color: '#fff' }}>Sarah Jenkins</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Academic Supervisor:</span>
                <span style={{ fontWeight: 500, color: '#fff' }}>Dr. Robert Chen</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              <span>Placement Progress</span>
              <span>50% Completed</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill blue" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSupervisorDashboard = () => (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><Users size={20} /></div>
          <div className="stat-value">6</div>
          <div className="stat-label">Assigned Interns</div>
          <div className="stat-change">4 software, 2 QA interns</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-icon"><Clock size={20} /></div>
          <div className="stat-value">3</div>
          <div className="stat-label">Pending Log Reviews</div>
          <div className="stat-change up">Requires review by Friday</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><CheckCircle size={20} /></div>
          <div className="stat-value">24</div>
          <div className="stat-label">Approved Logs</div>
          <div className="stat-change">+6 this week</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><Award size={20} /></div>
          <div className="stat-value">1 / 2</div>
          <div className="stat-label">Evaluations Done</div>
          <div className="stat-change">Final assessment in Wk 10</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Intern Performance Overview</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Alex Mercer', tech: 90, comm: 85, initiative: 88 },
                { name: 'John Doe', tech: 78, comm: 80, initiative: 75 },
                { name: 'Jane Smith', tech: 85, comm: 92, initiative: 90 },
                { name: 'Bob Johnson', tech: 82, comm: 75, initiative: 80 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Legend />
                <Bar dataKey="tech" fill="#3b82f6" name="Technical" />
                <Bar dataKey="comm" fill="#06b6d4" name="Communication" />
                <Bar dataKey="initiative" fill="#10b981" name="Initiative" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Action Items</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(245,158,11,0.06)', borderRadius: '8px', border: '1px solid rgba(245,158,11,0.15)' }}>
              <Clock size={18} style={{ color: 'var(--accent-amber)' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Review Alex Mercer - Week 5 Log</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Submitted 6 hours ago</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(245,158,11,0.06)', borderRadius: '8px', border: '1px solid rgba(245,158,11,0.15)' }}>
              <Clock size={18} style={{ color: 'var(--accent-amber)' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Review Jane Smith - Week 5 Log</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Submitted 1 day ago</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(59,130,246,0.06)', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.15)' }}>
              <Award size={18} style={{ color: 'var(--accent-blue)' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Midterm Evaluation for John Doe</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Pending submission</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAcademicDashboard = () => (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><Users size={20} /></div>
          <div className="stat-value">28</div>
          <div className="stat-label">Supervised Students</div>
          <div className="stat-change">12 companies represented</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><Award size={20} /></div>
          <div className="stat-value">84.2%</div>
          <div className="stat-label">Average Class Grade</div>
          <div className="stat-change up">+2.1% from last term</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-icon"><Clock size={20} /></div>
          <div className="stat-value">8</div>
          <div className="stat-label">Pending Midterms</div>
          <div className="stat-change">Needs grading by next week</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><CheckCircle size={20} /></div>
          <div className="stat-value">20 / 28</div>
          <div className="stat-label">Midterms Graded</div>
          <div className="stat-change">Progressing on schedule</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Grade Distribution</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { grade: 'A', students: 10 },
                { grade: 'B', students: 12 },
                { grade: 'C', students: 5 },
                { grade: 'D', students: 1 },
                { grade: 'F', students: 0 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="grade" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Bar dataKey="students" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Urgent Student Follow-ups</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(239,68,68,0.06)', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.15)' }}>
              <AlertCircle size={18} style={{ color: 'var(--accent-red)' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>John Doe (ByteTech) - Missed Wk 4 & 5 Logbook</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Overdue by 3 days</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(245,158,11,0.06)', borderRadius: '8px', border: '1px solid rgba(245,158,11,0.15)' }}>
              <Clock size={18} style={{ color: 'var(--accent-amber)' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Emily Davis (Nova Systems) - Supervisor Not Responding</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Check placement details</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAdminDashboard = () => (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><Users size={20} /></div>
          <div className="stat-value">66</div>
          <div className="stat-label">Active Users</div>
          <div className="stat-change up">+4 registered this week</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><Briefcase size={20} /></div>
          <div className="stat-value">45</div>
          <div className="stat-label">Active Placements</div>
          <div className="stat-change up">93.7% placement rate</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><TrendingUp size={20} /></div>
          <div className="stat-value">99.8%</div>
          <div className="stat-label">System Uptime</div>
          <div className="stat-change">All servers operational</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-icon"><FileText size={20} /></div>
          <div className="stat-value">12</div>
          <div className="stat-label">Pending Configurations</div>
          <div className="stat-change">Evaluation templates pending</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>System User Distribution</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminStatsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>System Audit Logs</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '13px', display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid rgba(59,130,246,0.08)' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#fff' }}>User Added</span>
                <span style={{ color: 'var(--text-secondary)', marginLeft: '8px' }}>Dr. Robert Chen added to Academic role</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>10m ago</span>
            </div>
            <div style={{ fontSize: '13px', display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid rgba(59,130,246,0.08)' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#fff' }}>Placement Created</span>
                <span style={{ color: 'var(--text-secondary)', marginLeft: '8px' }}>Alex Mercer assigned to ByteTech Solutions</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>2h ago</span>
            </div>
            <div style={{ fontSize: '13px', display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid rgba(59,130,246,0.08)' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#fff' }}>Backup Success</span>
                <span style={{ color: 'var(--text-secondary)', marginLeft: '8px' }}>Database snapshot successfully archived</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>4h ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'User'}!</h1>
          <p className="page-subtitle">Here is the overview for the Internship Logging & Evaluation System</p>
        </div>
      </div>

      {role === 'student' && renderStudentDashboard()}
      {role === 'supervisor' && renderSupervisorDashboard()}
      {role === 'academic' && renderAcademicDashboard()}
      {role === 'admin' && renderAdminDashboard()}
    </div>
  )
}
