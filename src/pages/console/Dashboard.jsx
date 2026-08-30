import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Video, Clock, Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'
import { Button, Card, StatusPill } from '../../components/shared'
import { mockQueue, mockPatients } from '../../data/mockData'

export default function ConsoleDashboard() {
  const navigate = useNavigate()
  const [queue, setQueue] = useState(mockQueue)

  const handleStartConsult = (patientId) => {
    navigate(`/console/case/${patientId}`)
  }

  const sortedQueue = [...queue].sort((a, b) => {
    const urgencyOrder = { urgent: 0, attention: 1, normal: 2 }
    return urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
  })

  const stats = {
    todayConsults: 12,
    waiting: queue.filter(q => q.status === 'vitals-done').length,
    avgWait: '11 min',
    completed: 8,
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">Live Patient Queue</h1>
        <p className="text-[#5C6772]">Teleconsultation dashboard for real-time case management</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E3F2FD] text-[#1565C0] rounded-xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">TODAY'S CONSULTS</p>
              <p className="text-2xl font-bold text-[#1A1F26]">{stats.todayConsults}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#FFF8E1] text-[#F9A825] rounded-xl">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">IN QUEUE</p>
              <p className="text-2xl font-bold text-[#F9A825]">{stats.waiting}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E0F2F1] text-[#00897B] rounded-xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">AVG WAIT TIME</p>
              <p className="text-2xl font-bold text-[#00897B]">{stats.avgWait}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">COMPLETED</p>
              <p className="text-2xl font-bold text-[#2E7D32]">{stats.completed}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Patient Queue Table */}
      <Card className="bg-white border-[#E1E6EA] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F5F7FA] border-b border-[#E1E6EA]">
              <tr>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Token</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Patient</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Wait Time</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Urgency</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Vitals</th>
                <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E6EA]">
              {sortedQueue.map((item) => {
                const patient = mockPatients.find(p => p.id === item.patientId)
                return (
                  <tr 
                    key={item.id} 
                    className={`hover:bg-[#F5F7FA] transition-colors ${
                      item.urgency === 'urgent' ? 'border-l-4 border-l-[#C62828]' :
                      item.urgency === 'attention' ? 'border-l-4 border-l-[#F9A825]' : ''
                    }`}
                  >
                    <td className="py-4 px-4">
                      <span className="text-2xl font-bold text-[#1565C0]">#{item.token}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-bold text-[#1A1F26]">{item.patientName}</p>
                        {patient && (
                          <p className="text-xs text-[#5C6772]">
                            {patient.age}Y/{patient.gender.charAt(0)} · {patient.village} · {patient.id}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-semibold text-[#5C6772]">{item.waitTime}</span>
                    </td>
                    <td className="py-4 px-4">
                      <StatusPill status={item.status} text={item.status.replace(/-/g, ' ').toUpperCase()} />
                    </td>
                    <td className="py-4 px-4">
                      <StatusPill status={item.urgency} text={item.urgency.toUpperCase()} />
                    </td>
                    <td className="py-4 px-4">
                      {item.vitalsComplete ? (
                        <span className="text-[#2E7D32] flex items-center gap-1 text-sm font-semibold">
                          <CheckCircle size={16} />
                          Complete
                        </span>
                      ) : (
                        <span className="text-[#F9A825] flex items-center gap-1 text-sm font-semibold">
                          <AlertCircle size={16} />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      {item.status === 'vitals-done' ? (
                        <Button 
                          variant="primary" 
                          size="sm"
                          onClick={() => handleStartConsult(item.patientId)}
                        >
                          <Video size={16} />
                          Start Consult
                        </Button>
                      ) : item.status === 'in-consultation' ? (
                        <Button variant="secondary" size="sm" disabled>
                          In Progress
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" disabled>
                          Waiting
                        </Button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
