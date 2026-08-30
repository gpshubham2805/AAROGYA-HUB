import { useState } from 'react'
import { Search, User, Calendar, FileText, Activity } from 'lucide-react'
import { Button, Card, Input, EmptyState } from '../../components/shared'
import { mockPatients } from '../../data/mockData'

export default function Records() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)

  const handleSearch = () => {
    if (!searchQuery) {
      setSearchResults([])
      return
    }
    
    const results = mockPatients.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery) ||
      p.id.includes(searchQuery)
    )
    setSearchResults(results)
    if (results.length === 1) {
      setSelectedPatient(results[0])
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">Electronic Health Records</h1>
        <p className="text-[#5C6772]">Search and view patient consultation history</p>
      </div>

      {/* Search Bar */}
      <Card className="bg-white border-[#E1E6EA]">
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by name, phone, or patient ID"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button variant="primary" onClick={handleSearch} className="px-8">
            <Search size={20} />
            Search
          </Button>
        </div>
      </Card>

      {/* Search Results */}
      {searchQuery && searchResults.length === 0 ? (
        <EmptyState
          icon={User}
          title="No records found"
          description="No patient matches your search criteria"
        />
      ) : searchResults.length > 0 && !selectedPatient ? (
        <div className="space-y-3">
          <p className="text-sm text-[#5C6772]">{searchResults.length} patient(s) found</p>
          {searchResults.map((patient) => (
            <Card
              key={patient.id}
              className="hover:border-[#1565C0] cursor-pointer transition-all"
              onClick={() => setSelectedPatient(patient)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E3F2FD] rounded-full flex items-center justify-center">
                    <User size={24} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1F26]">{patient.name}</h3>
                    <p className="text-sm text-[#5C6772]">
                      {patient.age}Y/{patient.gender} · {patient.village} · {patient.phone}
                    </p>
                  </div>
                </div>
                <Button variant="ghost">View Records</Button>
              </div>
            </Card>
          ))}
        </div>
      ) : selectedPatient ? (
        <div className="space-y-6">
          {/* Patient Header */}
          <Card className="bg-[#E3F2FD] border-[#90CAF9]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#1565C0] text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {selectedPatient.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#1A1F26]">{selectedPatient.name}</h2>
                  <div className="flex items-center gap-4 text-sm text-[#5C6772]">
                    <span>{selectedPatient.age} Years, {selectedPatient.gender}</span>
                    <span>Blood Group: {selectedPatient.bloodGroup}</span>
                    <span>Phone: {selectedPatient.phone}</span>
                  </div>
                  <p className="text-xs text-[#1565C0] font-mono mt-1">Patient ID: {selectedPatient.id}</p>
                </div>
              </div>
              <Button variant="ghost" onClick={() => setSelectedPatient(null)}>
                ← Back to Search
              </Button>
            </div>
          </Card>

          {/* Patient Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-white border-[#E1E6EA]">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-[#1565C0]" />
                <div>
                  <p className="text-xs text-[#5C6772]">Registration Date</p>
                  <p className="font-bold text-[#1A1F26]">{selectedPatient.registeredDate}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-white border-[#E1E6EA]">
              <div className="flex items-center gap-3">
                <Activity size={20} className="text-[#00897B]" />
                <div>
                  <p className="text-xs text-[#5C6772]">Total Visits</p>
                  <p className="font-bold text-[#1A1F26]">{selectedPatient.visits?.length || 0}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-white border-[#E1E6EA]">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#F9A825]" />
                <div>
                  <p className="text-xs text-[#5C6772]">Village</p>
                  <p className="font-bold text-[#1A1F26]">{selectedPatient.village}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Allergies */}
          {selectedPatient.allergies && selectedPatient.allergies.length > 0 && (
            <Card className="bg-[#FFEBEE] border-[#FFCDD2]">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#C62828]">⚠️ Known Allergies:</span>
                <span className="text-sm text-[#C62828]">{selectedPatient.allergies.join(', ')}</span>
              </div>
            </Card>
          )}

          {/* Visit History */}
          <Card className="bg-white border-[#E1E6EA] space-y-4">
            <h3 className="text-xl font-bold text-[#1A1F26]">Consultation History</h3>
            
            {selectedPatient.visits && selectedPatient.visits.length > 0 ? (
              <div className="space-y-3">
                {selectedPatient.visits.map((visit, index) => (
                  <div key={index} className="p-4 bg-[#F5F7FA] rounded-xl border border-[#E1E6EA]">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-[#E3F2FD] text-[#1565C0] rounded-full text-xs font-bold">
                            {visit.date}
                          </span>
                          <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-bold">
                            {visit.status.toUpperCase()}
                          </span>
                        </div>
                        <h4 className="font-bold text-[#1A1F26] mb-1">{visit.diagnosis}</h4>
                        <p className="text-sm text-[#5C6772]">Consulted by: {visit.doctor}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <FileText size={16} />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#5C6772]">No consultation history available</p>
            )}
          </Card>
        </div>
      ) : (
        <div className="text-center py-16">
          <Search size={64} className="text-[#E1E6EA] mx-auto mb-4" />
          <p className="text-[#5C6772]">Search for a patient to view their electronic health records</p>
        </div>
      )}
    </div>
  )
}
