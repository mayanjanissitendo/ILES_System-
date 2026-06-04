import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { BarChart3, TrendingUp, Users, CheckCircle } from 'lucide-react'

const submissionRates = [
  { week: 'Wk 1', rate: 98 },
  { week: 'Wk 2', rate: 95 },
  { week: 'Wk 3', rate: 92 },
  { week: 'Wk 4', rate: 89 },
  { week: 'Wk 5', rate: 94 }
]

const departmentStats = [
  { name: 'Comp Sci', averageScore: 88, placementCount: 22 },
  { name: 'Info Tech', averageScore: 82, placementCount: 14 },
  { name: 'Soft Eng', averageScore: 91, placementCount: 18 },
  { name: 'Cyber Sec', averageScore: 85, placementCount: 12 }
]

const companyDistribution = [
  { name: 'ByteTech', value: 18 },
  { name: 'Nova Systems', value: 12 },
  { name: 'PixelForge', value: 10 },
  { name: 'Other orgs', value: 26 }
]

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981']

export default function Reports() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">ILES System Metrics & Analytics</h1>
          <p className="page-subtitle">Visual statistics computed from Django backend database aggregation</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><BarChart3 size={20} /></div>
          <div className="stat-value">66</div>
          <div className="stat-label">Total Placed Students</div>
          <div className="stat-change up">94% placement target reached</div>
        </div>
        <div className="stat-card teal">
          <div className="stat-icon"><CheckCircle size={20} /></div>
          <div className="stat-value">93.6%</div>
          <div className="stat-label">Average Log Submission Rate</div>
          <div className="stat-change up">Exceeds standard 90%</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><TrendingUp size={20} /></div>
          <div className="stat-value">86.5%</div>
          <div className="stat-label">Global Average Score</div>
          <div className="stat-change up">+1.8% from last term</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '24px' }}>
        {/* Weekly Log Submission Rate */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Weekly Log Submission Rate (%)</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={submissionRates}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[80, 100]} />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Line type="monotone" dataKey="rate" stroke="#06b6d4" strokeWidth={3} activeDot={{ r: 8 }} name="Submission Rate" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic Performance by Department */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Average Score & Placements by Department</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                <Legend />
                <Bar dataKey="averageScore" fill="#3b82f6" name="Avg Grade Score (%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="placementCount" fill="#8b5cf6" name="Total Placed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid-3">
        {/* Placement Distribution Pie */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 600 }}>Intern Distribution by Host Organization</h3>
          <div style={{ display: 'flex', alignItems: 'center', height: '240px' }}>
            <div style={{ width: '50%', height: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={companyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {companyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#0f1f3a', borderColor: 'rgba(59,130,246,0.2)', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ width: '50%', display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' }}>
              {companyDistribution.map((entry, idx) => (
                <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: COLORS[idx % COLORS.length] }}></div>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{entry.value} interns</span>
                  <span style={{ color: 'var(--text-secondary)' }}>at {entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aggregate Target Summary */}
        <div className="card" style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: '14px', fontSize: '15px', fontWeight: 600 }}>Evaluation Status</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                <span>Midterm Evaluations</span>
                <span>85% Completed</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill blue" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                <span>Final Assessments</span>
                <span>20% Completed</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill green" style={{ width: '20%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
