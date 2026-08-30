import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, Users, Activity, AlertTriangle, MapPin, Clock } from 'lucide-react'
import { Card, StatusPill } from '../../components/shared'
import { mockAnalytics, mockKiosks } from '../../data/mockData'

export default function AdminDashboard() {
  const stats = {
    totalConsults: mockAnalytics.totalConsults,
    todayConsults: mockAnalytics.todayConsults,
    avgWaitTime: mockAnalytics.avgWaitTime,
    activeKiosks: mockAnalytics.activeKiosks,
    totalKiosks: mockAnalytics.totalKiosks,
    syncFailures: mockAnalytics.syncFailures,
  }

  const onlineKiosks = mockKiosks.filter(k => k.status === 'online')
  const offlineKiosks = mockKiosks.filter(k => k.status === 'offline')

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">District Overview Dashboard</h1>
        <p className="text-[#5C6772]">Real-time network health and analytics for Varanasi District</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#FFF8E1] text-[#F9A825] rounded-xl">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">TOTAL CONSULTATIONS</p>
              <p className="text-2xl font-bold text-[#1A1F26]">{stats.totalConsults}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E3F2FD] text-[#1565C0] rounded-xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">TODAY'S CONSULTS</p>
              <p className="text-2xl font-bold text-[#1565C0]">{stats.todayConsults}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">ACTIVE KIOSKS</p>
              <p className="text-2xl font-bold text-[#2E7D32]">{stats.activeKiosks}/{stats.totalKiosks}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#FFEBEE] text-[#C62828] rounded-xl">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">SYNC FAILURES</p>
              <p className="text-2xl font-bold text-[#C62828]">{stats.syncFailures}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend Chart */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Weekly Consultation Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={mockAnalytics.weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis dataKey="day" stroke="#5C6772" style={{ fontSize: 12 }} />
              <YAxis stroke="#5C6772" style={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="consults" 
                stroke="#1565C0" 
                strokeWidth={3}
                dot={{ fill: '#1565C0', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Villages Chart */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Top Villages by Volume</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={mockAnalytics.topVillages} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis type="number" stroke="#5C6772" style={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" stroke="#5C6772" style={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="consults" fill="#F9A825" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Kiosk Status Summary */}
      <Card className="bg-white border-[#E1E6EA] space-y-4">
        <h3 className="text-lg font-bold text-[#1A1F26]">Network Status Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Online Kiosks */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-[#2E7D32] rounded-full" />
              <h4 className="font-bold text-[#2E7D32]">Online ({onlineKiosks.length})</h4>
            </div>
            {onlineKiosks.map(kiosk => (
              <div key={kiosk.id} className="p-3 bg-[#E8F5E9] rounded-lg border border-[#A5D6A7] flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#1A1F26]">{kiosk.name}</p>
                  <p className="text-xs text-[#5C6772]">{kiosk.village} · {kiosk.healthWorker}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#2E7D32]">{kiosk.todayConsults} consults</p>
                  <p className="text-xs text-[#5C6772]">{kiosk.lastSync}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Offline/Issues Kiosks */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-[#C62828] rounded-full" />
              <h4 className="font-bold text-[#C62828]">Offline / Issues ({offlineKiosks.length + 1})</h4>
            </div>
            {offlineKiosks.map(kiosk => (
              <div key={kiosk.id} className="p-3 bg-[#FFEBEE] rounded-lg border border-[#FFCDD2] flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#1A1F26]">{kiosk.name}</p>
                  <p className="text-xs text-[#5C6772]">{kiosk.village} · {kiosk.healthWorker}</p>
                </div>
                <div className="text-right">
                  <StatusPill status="urgent" text="OFFLINE" />
                  <p className="text-xs text-[#C62828] mt-1">Last sync: {kiosk.lastSync}</p>
                </div>
              </div>
            ))}
            {mockKiosks.filter(k => k.status === 'syncing').map(kiosk => (
              <div key={kiosk.id} className="p-3 bg-[#FFF8E1] rounded-lg border border-[#FFE082] flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#1A1F26]">{kiosk.name}</p>
                  <p className="text-xs text-[#5C6772]">{kiosk.village} · {kiosk.healthWorker}</p>
                </div>
                <div className="text-right">
                  <StatusPill status="syncing" text="SYNCING" />
                  <p className="text-xs text-[#F9A825] mt-1">{kiosk.pendingSync} pending</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
