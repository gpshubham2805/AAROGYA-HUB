import { useState } from 'react'
import { AlertTriangle, WifiOff, Database, Activity, Clock, CheckCircle, XCircle, Bell, Filter } from 'lucide-react'
import { Button, Card, StatusPill } from '../../components/shared'

export default function Alerts() {
  const [filterLevel, setFilterLevel] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock alerts data
  const alerts = [
    {
      id: 'ALT001',
      type: 'outage',
      level: 'critical',
      title: 'Kiosk Offline - Mirzapur Health Post',
      description: 'K006 has been offline for 5 hours. Last heartbeat received at 12:15 PM.',
      timestamp: '2026-08-24T12:15:00',
      status: 'active',
      kioskId: 'K006',
      location: 'Mirzapur',
    },
    {
      id: 'ALT002',
      type: 'sync-failure',
      level: 'warning',
      title: 'Sync Failures - Nayagaon Health Post',
      description: '4 records failed to sync. Manual intervention may be required.',
      timestamp: '2026-08-24T14:30:00',
      status: 'active',
      kioskId: 'K003',
      location: 'Nayagaon',
    },
    {
      id: 'ALT003',
      type: 'performance',
      level: 'warning',
      title: 'High Wait Times - Sultanpur PHC',
      description: 'Average wait time exceeded 20 minutes. Consider adding specialist capacity.',
      timestamp: '2026-08-24T15:45:00',
      status: 'active',
      kioskId: 'K004',
      location: 'Sultanpur',
    },
    {
      id: 'ALT004',
      type: 'connectivity',
      level: 'info',
      title: 'Intermittent Connectivity - Rampur Sub-Center',
      description: 'K002 experiencing intermittent network drops. Monitoring.',
      timestamp: '2026-08-24T16:10:00',
      status: 'acknowledged',
      kioskId: 'K002',
      location: 'Rampur',
    },
    {
      id: 'ALT005',
      type: 'outage',
      level: 'critical',
      title: 'Kiosk Offline - Nayagaon Health Post',
      description: 'K003 offline for 2 hours. Network connectivity issue suspected.',
      timestamp: '2026-08-24T11:20:00',
      status: 'resolved',
      kioskId: 'K003',
      location: 'Nayagaon',
    },
    {
      id: 'ALT006',
      type: 'device',
      level: 'warning',
      title: 'Sensor Malfunction - Chandpur PHC',
      description: 'BP sensor reporting inconsistent readings on K001.',
      timestamp: '2026-08-24T09:30:00',
      status: 'resolved',
      kioskId: 'K001',
      location: 'Chandpur',
    },
  ]

  const filteredAlerts = alerts.filter(alert => {
    const matchesLevel = filterLevel === 'all' || alert.level === filterLevel
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus
    return matchesLevel && matchesStatus
  })

  const activeAlertsCount = alerts.filter(a => a.status === 'active').length
  const criticalCount = alerts.filter(a => a.level === 'critical' && a.status === 'active').length
  const warningCount = alerts.filter(a => a.level === 'warning' && a.status === 'active').length

  const getAlertIcon = (type) => {
    switch (type) {
      case 'outage': return WifiOff
      case 'sync-failure': return Database
      case 'performance': return Activity
      case 'connectivity': return AlertTriangle
      case 'device': return AlertTriangle
      default: return Bell
    }
  }

  const getAlertColor = (level) => {
    switch (level) {
      case 'critical': return 'bg-[#FFEBEE] border-[#FFCDD2] text-[#C62828]'
      case 'warning': return 'bg-[#FFF8E1] border-[#FFE082] text-[#F9A825]'
      case 'info': return 'bg-[#E3F2FD] border-[#90CAF9] text-[#1565C0]'
      default: return 'bg-[#F5F7FA] border-[#E1E6EA] text-[#5C6772]'
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    
    if (diffMins < 60) return `${diffMins} min ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">System Alerts & Notifications</h1>
        <p className="text-[#5C6772]">Real-time monitoring and incident management</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-[#FFEBEE] border-[#FFCDD2]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#C62828] font-semibold mb-1">CRITICAL ALERTS</p>
              <p className="text-3xl font-bold text-[#C62828]">{criticalCount}</p>
            </div>
            <AlertTriangle size={40} className="text-[#C62828] opacity-50" />
          </div>
        </Card>

        <Card className="bg-[#FFF8E1] border-[#FFE082]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#F9A825] font-semibold mb-1">WARNINGS</p>
              <p className="text-3xl font-bold text-[#F9A825]">{warningCount}</p>
            </div>
            <AlertTriangle size={40} className="text-[#F9A825] opacity-50" />
          </div>
        </Card>

        <Card className="bg-[#E3F2FD] border-[#90CAF9]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#1565C0] font-semibold mb-1">ACTIVE ALERTS</p>
              <p className="text-3xl font-bold text-[#1565C0]">{activeAlertsCount}</p>
            </div>
            <Bell size={40} className="text-[#1565C0] opacity-50" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-[#5C6772]" />
          <span className="text-sm font-semibold text-[#5C6772]">Filters:</span>
        </div>

        <div className="flex gap-2">
          <select
            className="px-4 py-2 rounded-xl border border-[#E1E6EA] bg-white focus:outline-none focus:ring-2 focus:ring-[#1565C0] text-sm"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            <option value="all">All Levels</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>

          <select
            className="px-4 py-2 rounded-xl border border-[#E1E6EA] bg-white focus:outline-none focus:ring-2 focus:ring-[#1565C0] text-sm"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div className="ml-auto">
          <Button variant="outline" size="sm">
            <CheckCircle size={16} />
            Mark All as Read
          </Button>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.map(alert => {
          const Icon = getAlertIcon(alert.type)
          return (
            <Card
              key={alert.id}
              className={`border-l-4 transition-all hover:shadow-md ${getAlertColor(alert.level)}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-xl ${
                    alert.level === 'critical' ? 'bg-[#C62828]/10' :
                    alert.level === 'warning' ? 'bg-[#F9A825]/10' : 'bg-[#1565C0]/10'
                  }`}>
                    <Icon size={24} className={
                      alert.level === 'critical' ? 'text-[#C62828]' :
                      alert.level === 'warning' ? 'text-[#F9A825]' : 'text-[#1565C0]'
                    } />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-[#1A1F26]">{alert.title}</h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                        alert.level === 'critical' ? 'bg-[#C62828] text-white' :
                        alert.level === 'warning' ? 'bg-[#F9A825] text-white' : 'bg-[#1565C0] text-white'
                      }`}>
                        {alert.level}
                      </span>
                      {alert.status === 'resolved' && (
                        <span className="px-2.5 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-bold uppercase border border-[#A5D6A7]">
                          RESOLVED
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#5C6772] mb-3">{alert.description}</p>

                    <div className="flex items-center gap-4 text-xs text-[#5C6772]">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {formatTimestamp(alert.timestamp)}
                      </span>
                      <span className="font-mono font-semibold">{alert.kioskId}</span>
                      <span>{alert.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {alert.status === 'active' && (
                    <>
                      <Button variant="primary" size="sm">
                        Acknowledge
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </>
                  )}
                  {alert.status === 'acknowledged' && (
                    <Button variant="secondary" size="sm">
                      <CheckCircle size={16} />
                      Resolve
                    </Button>
                  )}
                  {alert.status === 'resolved' && (
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {filteredAlerts.length === 0 && (
        <Card className="bg-white border-[#E1E6EA]">
          <div className="text-center py-12">
            <CheckCircle size={64} className="text-[#2E7D32] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1A1F26] mb-2">All Clear!</h3>
            <p className="text-[#5C6772]">No alerts match your current filters</p>
          </div>
        </Card>
      )}
    </div>
  )
}
