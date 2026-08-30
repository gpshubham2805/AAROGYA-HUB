import { useState } from 'react'
import { MapPin, Monitor, Users, Activity, Search, Filter } from 'lucide-react'
import { Button, Card, Input, StatusPill } from '../../components/shared'
import { mockKiosks } from '../../data/mockData'

export default function Kiosks() {
  const [viewMode, setViewMode] = useState('table') // 'table' or 'map'
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredKiosks = mockKiosks.filter(kiosk => {
    const matchesSearch = kiosk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         kiosk.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         kiosk.healthWorker.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || kiosk.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">Kiosk Network Management</h1>
        <p className="text-[#5C6772]">Monitor and manage all telemedicine kiosk terminals</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[300px]">
          <Input
            placeholder="Search by kiosk name, village, or health worker..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search size={18} />}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-[#5C6772]" />
          <select
            className="px-4 py-3 rounded-xl border border-[#E1E6EA] bg-white focus:outline-none focus:ring-2 focus:ring-[#1565C0] text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="syncing">Syncing</option>
          </select>
        </div>

        <div className="flex gap-2 border border-[#E1E6EA] rounded-xl p-1">
          <Button
            variant={viewMode === 'table' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            Table View
          </Button>
          <Button
            variant={viewMode === 'map' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('map')}
          >
            Map View
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-[#E8F5E9] border-[#A5D6A7]">
          <div className="text-center">
            <p className="text-3xl font-bold text-[#2E7D32]">{mockKiosks.filter(k => k.status === 'online').length}</p>
            <p className="text-sm text-[#2E7D32] font-semibold">Online Kiosks</p>
          </div>
        </Card>
        <Card className="bg-[#FFEBEE] border-[#FFCDD2]">
          <div className="text-center">
            <p className="text-3xl font-bold text-[#C62828]">{mockKiosks.filter(k => k.status === 'offline').length}</p>
            <p className="text-sm text-[#C62828] font-semibold">Offline Kiosks</p>
          </div>
        </Card>
        <Card className="bg-[#FFF8E1] border-[#FFE082]">
          <div className="text-center">
            <p className="text-3xl font-bold text-[#F9A825]">{mockKiosks.reduce((sum, k) => sum + k.pendingSync, 0)}</p>
            <p className="text-sm text-[#F9A825] font-semibold">Pending Syncs</p>
          </div>
        </Card>
        <Card className="bg-[#E3F2FD] border-[#90CAF9]">
          <div className="text-center">
            <p className="text-3xl font-bold text-[#1565C0]">{mockKiosks.reduce((sum, k) => sum + k.todayConsults, 0)}</p>
            <p className="text-sm text-[#1565C0] font-semibold">Today's Total</p>
          </div>
        </Card>
      </div>

      {/* Content Area */}
      {viewMode === 'table' ? (
        <Card className="bg-white border-[#E1E6EA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F5F7FA] border-b border-[#E1E6EA]">
                <tr>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Kiosk ID</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Location</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Health Worker</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Status</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Last Sync</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Today</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider">Pending</th>
                  <th className="py-3 px-4 text-xs font-bold text-[#5C6772] uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6EA]">
                {filteredKiosks.map((kiosk) => (
                  <tr key={kiosk.id} className="hover:bg-[#F5F7FA] transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Monitor size={18} className="text-[#1565C0]" />
                        <span className="font-mono font-bold text-[#1A1F26]">{kiosk.id}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-bold text-[#1A1F26]">{kiosk.name}</p>
                        <p className="text-xs text-[#5C6772]">{kiosk.village}, {kiosk.district}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-[#5C6772]" />
                        <span className="text-sm text-[#1A1F26]">{kiosk.healthWorker}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <StatusPill status={kiosk.status} text={kiosk.status.toUpperCase()} />
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-[#5C6772]">{kiosk.lastSync}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        <Activity size={16} className="text-[#1565C0]" />
                        <span className="font-bold text-[#1A1F26]">{kiosk.todayConsults}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-bold ${kiosk.pendingSync > 0 ? 'text-[#F9A825]' : 'text-[#2E7D32]'}`}>
                        {kiosk.pendingSync}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredKiosks.length === 0 && (
            <div className="text-center py-12">
              <MapPin size={48} className="text-[#E1E6EA] mx-auto mb-3" />
              <p className="text-[#5C6772]">No kiosks match your filters</p>
            </div>
          )}
        </Card>
      ) : (
        <Card className="bg-white border-[#E1E6EA] p-8">
          <div className="text-center py-12 space-y-4">
            <MapPin size={64} className="text-[#1565C0] mx-auto" />
            <h3 className="text-xl font-bold text-[#1A1F26]">Interactive Map View</h3>
            <p className="text-[#5C6772] max-w-md mx-auto">
              Geographic visualization of kiosk network across Varanasi district would be displayed here using Leaflet/Mapbox.
            </p>
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-4">
              {filteredKiosks.map(kiosk => (
                <div key={kiosk.id} className="p-3 bg-[#F5F7FA] rounded-lg border border-[#E1E6EA]">
                  <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${
                    kiosk.status === 'online' ? 'bg-[#2E7D32]' : 
                    kiosk.status === 'offline' ? 'bg-[#C62828]' : 'bg-[#F9A825]'
                  }`} />
                  <p className="text-xs font-bold text-[#1A1F26]">{kiosk.village}</p>
                  <p className="text-[10px] text-[#5C6772]">{kiosk.id}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
