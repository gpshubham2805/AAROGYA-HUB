import { useParams, useNavigate } from 'react-router-dom'
import { FileText, ShieldCheck } from 'lucide-react'
import { Button, Card, VideoCallFeed } from '../../components/shared'
import { mockPatients, mockDoctors } from '../../data/mockData'
import { useApp } from '../../context/AppContext'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function Consultation() {
  const { patientId, id } = useParams()
  const navigate = useNavigate()
  const targetId = patientId || id
  const { connectedDoctorId, rememberConnectedDoctor } = useApp()
  const { t } = useKioskTranslation()
  const patient = mockPatients.find(p => p.id === targetId) || mockPatients[0]
  const doctor = mockDoctors.find(item => item.id === connectedDoctorId) || mockDoctors[0]

  const handleEndCall = () => {
    rememberConnectedDoctor(doctor.id)
    navigate(`/kiosk/prescription/${targetId}`)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Top Telemetry Strip */}
      <div className="bg-[#1A1F26] text-white p-4 lg:p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-md border border-[#333E48]">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-[#1565C0] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-xs">
            {patient.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">{patient.name} ({patient.age}Y/{patient.gender.charAt(0)})</h3>
            <p className="text-xs text-[#90CAF9]">{t('consult.patientId', { id: patient.id, village: patient.village })}</p>
          </div>
        </div>

        {/* Real-time vitals readout for doctor */}
        <div className="flex items-center gap-6 text-sm bg-[#263238] px-5 py-2.5 rounded-xl border border-[#37474F]">
          <div className="text-center border-r border-[#455A64] pr-5">
            <span className="text-[#90A4AE] text-[10px] uppercase font-bold block">{t('consult.bp')}</span>
            <span className="font-mono font-bold text-[#FDD835]">138/86</span>
          </div>
          <div className="text-center border-r border-[#455A64] pr-5">
            <span className="text-[#90A4AE] text-[10px] uppercase font-bold block">{t('consult.spo2')}</span>
            <span className="font-mono font-bold text-[#4CAF50]">98%</span>
          </div>
          <div className="text-center border-r border-[#455A64] pr-5">
            <span className="text-[#90A4AE] text-[10px] uppercase font-bold block">{t('consult.heartRate')}</span>
            <span className="font-mono font-bold text-[#4CAF50]">76 bpm</span>
          </div>
          <div className="text-center">
            <span className="text-[#90A4AE] text-[10px] uppercase font-bold block">{t('consult.fev1Fvc')}</span>
            <span className="font-mono font-bold text-[#4CAF50]">81%</span>
          </div>
        </div>
      </div>

      {/* Main Video Call Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Remote Doctor Video Feed (Main Window - 9 Cols) */}
        <div className="lg:col-span-9 h-[520px] min-h-[420px]">
          <VideoCallFeed
            remoteName={doctor.name}
            remoteRole={`${doctor.specialization} · ${doctor.rmpId}`}
            localLabel={t('video.cameraLabel')}
            onEndCall={handleEndCall}
          />
        </div>

        {/* Side Tele-Consultation Assistant Panel (3 Cols) */}
        <Card className="lg:col-span-3 flex flex-col justify-between bg-white border-[#E1E6EA] shadow-xs">
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-[#1A1F26] border-b border-[#E1E6EA] pb-2.5 flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#1565C0]" />
              {t('consult.progress')}
            </h4>
            
            <ul className="space-y-3.5 text-xs text-[#5C6772]">
              <li className="flex items-start gap-2.5 text-[#2E7D32]">
                <span className="w-5 h-5 rounded-full bg-[#E8F5E9] flex items-center justify-center font-bold text-[11px] shrink-0">✓</span>
                <span>{t('consult.vitalsTransmitted')}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[#2E7D32]">
                <span className="w-5 h-5 rounded-full bg-[#E8F5E9] flex items-center justify-center font-bold text-[11px] shrink-0">✓</span>
                <span>{t('consult.workerPresent')}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[#1565C0] font-semibold">
                <span className="w-5 h-5 rounded-full bg-[#E3F2FD] flex items-center justify-center font-bold text-[11px] shrink-0">●</span>
                <span>{t('consult.doctorReviewing')}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[#9E9E9E]">
                <span className="w-5 h-5 rounded-full bg-[#F5F5F5] flex items-center justify-center font-bold text-[11px] shrink-0">○</span>
                <span>{t('consult.prescriptionGeneration')}</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E1E6EA]">
            <Button variant="primary" fullWidth onClick={handleEndCall}>
              <FileText size={18} />
              {t('consult.proceedPrescription')}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
