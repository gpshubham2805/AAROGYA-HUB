import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { User, Activity, FileText, Pill, Plus, Trash2, Send } from 'lucide-react'
import { Button, Card, Input, VideoCallFeed } from '../../components/shared'
import { mockPatients, mockVitals } from '../../data/mockData'

export default function CaseView() {
  const { patientId, id } = useParams()
  const navigate = useNavigate()
  const targetId = patientId || id
  const patient = mockPatients.find(p => p.id === targetId) || mockPatients[0]
  const vitals = mockVitals[patient.id]

  const [showRxDrawer, setShowRxDrawer] = useState(true)

  const [prescription, setPrescription] = useState({
    diagnosis: '',
    medicines: [{ name: '', dose: '', frequency: '', duration: '', timing: 'morning' }],
    advice: '',
    followUp: '',
  })

  const addMedicine = () => {
    setPrescription(prev => ({
      ...prev,
      medicines: [...prev.medicines, { name: '', dose: '', frequency: '', duration: '', timing: 'morning' }]
    }))
  }

  const removeMedicine = (index) => {
    setPrescription(prev => ({
      ...prev,
      medicines: prev.medicines.filter((_, i) => i !== index)
    }))
  }

  const updateMedicine = (index, field, value) => {
    setPrescription(prev => ({
      ...prev,
      medicines: prev.medicines.map((med, i) => 
        i === index ? { ...med, [field]: value } : med
      )
    }))
  }

  const handleSendPrescription = () => {
    alert('Prescription sent to kiosk and patient SMS!')
    navigate('/console')
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E1E6EA]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/console')}
            className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-600"
            title="Back to Dashboard"
          >
            ← Back
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#1A1F26]">
              Consultation Room · {patient.name}
            </h1>
            <p className="text-xs text-[#5C6772]">
              Case ID: {patient.id} · Token #04 · Kiosk: Chandpur (K-104)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold rounded-full border border-[#A5D6A7]">
            ● Active Consultation
          </span>
          <Button variant="outline" size="sm" onClick={() => navigate('/console')}>
            Exit Case
          </Button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Patient Profile & Vitals (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Patient Profile Card */}
          <Card className="bg-white border-[#E1E6EA] shadow-xs">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 bg-[#E3F2FD] text-[#1565C0] rounded-2xl flex items-center justify-center font-bold text-lg shadow-xs">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-base text-[#1A1F26]">{patient.name}</h3>
                <p className="text-xs text-[#5C6772]">
                  {patient.age}Y / {patient.gender} · {patient.village}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-[#E1E6EA] pt-3">
              <div className="flex justify-between py-1">
                <span className="text-[#5C6772]">Patient ID:</span>
                <span className="font-mono font-semibold text-[#1A1F26]">{patient.id}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#5C6772]">Blood Group:</span>
                <span className="font-bold text-[#1A1F26]">{patient.bloodGroup}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#5C6772]">Phone:</span>
                <span className="font-mono text-[#1A1F26]">{patient.phone}</span>
              </div>
              {patient.allergies && patient.allergies.length > 0 && (
                <div className="pt-2 border-t border-[#FFCDD2] mt-2">
                  <span className="text-xs text-[#C62828] font-bold block bg-[#FFEBEE] p-2 rounded-lg border border-[#FFCDD2]">
                    ⚠️ Allergies: {patient.allergies.join(', ')}
                  </span>
                </div>
              )}
            </div>
          </Card>

          {/* Live Telemetry Vitals */}
          <Card className="bg-white border-[#E1E6EA] space-y-3.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E1E6EA] pb-2.5">
              <h4 className="font-bold text-sm text-[#1A1F26] flex items-center gap-2">
                <Activity size={18} className="text-[#00897B]" />
                Live Diagnostic Vitals
              </h4>
              <span className="text-[10px] bg-[#E0F2F1] text-[#00695C] px-2 py-0.5 rounded font-bold uppercase">
                Synced
              </span>
            </div>

            {vitals ? (
              <div className="grid grid-cols-2 gap-2.5">
                {vitals.bp && (
                  <div className="p-3 bg-[#FFF8E1] rounded-xl border border-[#FFE082]">
                    <span className="text-[10px] text-[#795548] font-bold block uppercase">Blood Pressure</span>
                    <span className={`text-base font-bold font-mono ${vitals.bp.status === 'normal' ? 'text-[#2E7D32]' : 'text-[#D84315]'}`}>
                      {vitals.bp.systolic}/{vitals.bp.diastolic}
                    </span>
                    <span className="text-[10px] text-[#8D6E63] block">mmHg</span>
                  </div>
                )}

                {vitals.spo2 && (
                  <div className="p-3 bg-[#E8F5E9] rounded-xl border border-[#A5D6A7]">
                    <span className="text-[10px] text-[#2E7D32] font-bold block uppercase">Oxygen (SpO₂)</span>
                    <span className="text-base font-bold font-mono text-[#2E7D32]">{vitals.spo2.value}%</span>
                    <span className="text-[10px] text-[#4CAF50] block">Normal</span>
                  </div>
                )}

                {vitals.ecg && (
                  <div className="p-3 bg-[#E8F5E9] rounded-xl border border-[#A5D6A7]">
                    <span className="text-[10px] text-[#2E7D32] font-bold block uppercase">Heart Rate</span>
                    <span className="text-base font-bold font-mono text-[#2E7D32]">{vitals.ecg.heartRate} bpm</span>
                    <span className="text-[10px] text-[#4CAF50] block">{vitals.ecg.rhythm}</span>
                  </div>
                )}

                {vitals.spirometry && (
                  <div className="p-3 bg-[#E3F2FD] rounded-xl border border-[#90CAF9]">
                    <span className="text-[10px] text-[#1565C0] font-bold block uppercase">Spirometry</span>
                    <span className="text-base font-bold font-mono text-[#1565C0]">{vitals.spirometry.ratio}%</span>
                    <span className="text-[10px] text-[#1E88E5] block">FEV1/FVC</span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#5C6772]">No vitals data available</p>
            )}
          </Card>

          {/* Past Visits */}
          <Card className="bg-white border-[#E1E6EA] space-y-3 shadow-xs">
            <h4 className="font-bold text-sm text-[#1A1F26]">Medical History</h4>
            {patient.visits && patient.visits.length > 0 ? (
              <div className="space-y-2">
                {patient.visits.map((visit, index) => (
                  <div key={index} className="p-2.5 bg-[#F5F7FA] rounded-xl text-xs border border-[#E1E6EA]">
                    <p className="font-bold text-[#1A1F26]">{visit.diagnosis}</p>
                    <p className="text-[#5C6772] mt-0.5">{visit.date} · {visit.doctor}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#5C6772]">No previous recorded visits</p>
            )}
          </Card>
        </div>

        {/* Center Column: Video Tele-consultation Feed (4 or 8 Cols depending on drawer) */}
        <div className={`${showRxDrawer ? 'lg:col-span-4' : 'lg:col-span-8'} space-y-4`}>
          <div className="h-[460px] min-h-[400px]">
            <VideoCallFeed
              remoteName={`${patient.name}`}
              remoteRole={`Patient (${patient.age}Y/${patient.gender}) · ${patient.village}`}
              localLabel="Doctor Camera"
              onEndCall={() => navigate('/console')}
            />
          </div>

          <Button 
            variant={showRxDrawer ? "outline" : "primary"} 
            fullWidth 
            onClick={() => setShowRxDrawer(!showRxDrawer)}
          >
            <FileText size={18} />
            {showRxDrawer ? 'Collapse Prescription Form' : 'Open Digital Prescription Builder'}
          </Button>
        </div>

        {/* Right Column: Digital Prescription Drawer (4 Cols) */}
        {showRxDrawer && (
          <div className="lg:col-span-4 space-y-5">
            <Card className="bg-white border-[#E1E6EA] space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E1E6EA] pb-3">
                <h4 className="font-bold text-base text-[#1A1F26] flex items-center gap-2">
                  <Pill size={20} className="text-[#00897B]" />
                  Digital Rx Generator
                </h4>
                <span className="text-xs font-bold text-[#00897B] bg-[#E0F2F1] px-2.5 py-1 rounded-full">
                  E-Prescription
                </span>
              </div>

              {/* Diagnosis */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                  Primary Diagnosis *
                </label>
                <Input
                  placeholder="e.g. Acute Bronchitis / Essential Hypertension"
                  value={prescription.diagnosis}
                  onChange={(e) => setPrescription({ ...prescription, diagnosis: e.target.value })}
                />
              </div>

              {/* Medicines */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                    Medications List
                  </label>
                  <Button variant="ghost" size="sm" onClick={addMedicine}>
                    <Plus size={15} />
                    Add Med
                  </Button>
                </div>

                {prescription.medicines.map((med, index) => (
                  <div key={index} className="p-3 bg-[#FAFBFD] rounded-xl space-y-2 border border-[#E1E6EA]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#00897B]">Medication #{index + 1}</span>
                      {prescription.medicines.length > 1 && (
                        <button
                          onClick={() => removeMedicine(index)}
                          className="text-[#C62828] hover:bg-[#FFEBEE] p-1 rounded"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>

                    <Input
                      placeholder="Medicine name (e.g., Paracetamol 500mg)"
                      value={med.name}
                      onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder="Dose (e.g. 1 tab)"
                        value={med.dose}
                        onChange={(e) => updateMedicine(index, 'dose', e.target.value)}
                      />
                      <Input
                        placeholder="Duration (e.g. 5 days)"
                        value={med.duration}
                        onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                      />
                    </div>

                    <Input
                      placeholder="Frequency (e.g. 1-0-1 after food)"
                      value={med.frequency}
                      onChange={(e) => updateMedicine(index, 'frequency', e.target.value)}
                    />
                  </div>
                ))}
              </div>

              {/* Advice */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                  Doctor Advice & Instructions
                </label>
                <textarea
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E1E6EA] focus:outline-none focus:ring-2 focus:ring-[#00897B] focus:border-transparent text-sm resize-none"
                  rows="3"
                  placeholder="Drink warm water, rest, avoid oily food..."
                  value={prescription.advice}
                  onChange={(e) => setPrescription({ ...prescription, advice: e.target.value })}
                />
              </div>

              {/* Follow-up */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                  Follow-up Date
                </label>
                <Input
                  type="date"
                  value={prescription.followUp}
                  onChange={(e) => setPrescription({ ...prescription, followUp: e.target.value })}
                />
              </div>

              {/* Send Prescription */}
              <Button variant="primary" fullWidth size="lg" onClick={handleSendPrescription}>
                <Send size={18} />
                Send Rx to Kiosk & SMS
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
