import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Activity, Heart, Wind, Zap, RefreshCw, Video, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react'
import { Button, Card, VitalsCard, StatusPill } from '../../components/shared'
import { mockPatients, mockVitals, mockDoctors } from '../../data/mockData'
import { useApp } from '../../context/AppContext'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function VitalsCapture() {
  const { patientId, id } = useParams()
  const navigate = useNavigate()
  const targetId = patientId || id
  const { connectedDoctorId, rememberConnectedDoctor } = useApp()
  const { t } = useKioskTranslation()
  const patient = mockPatients.find(p => p.id === targetId) || mockPatients[0]
  const defaultDoctorId = mockDoctors.some(item => item.id === connectedDoctorId)
    ? connectedDoctorId
    : mockDoctors[0].id
  const [selectedDoctorId, setSelectedDoctorId] = useState(defaultDoctorId)
  const selectedDoctor = mockDoctors.find(item => item.id === selectedDoctorId) || mockDoctors[0]

  // State for simulated sensor readings
  const [readings, setReadings] = useState({
    bp: { systolic: 138, diastolic: 86, status: 'attention', done: true },
    spo2: { value: 98, status: 'normal', done: true },
    ecg: { heartRate: 76, rhythm: 'Normal Sinus Rhythm', status: 'normal', done: true },
    spirometry: { fev1: 2.9, fvc: 3.6, ratio: 81, status: 'normal', done: true },
  })

  const [activeReading, setActiveReading] = useState(null)

  const handleSimulateRead = (vitalType) => {
    setActiveReading(vitalType)
    setTimeout(() => {
      setActiveReading(null)
      setReadings(prev => ({
        ...prev,
        [vitalType]: { ...prev[vitalType], done: true }
      }))
    }, 2500)
  }

  const handleConnectDoctor = () => {
    rememberConnectedDoctor(selectedDoctor.id)
    navigate(`/kiosk/consultation/${targetId}`)
  }

  const getDoctorStatusLabel = (status) => {
    const statusKey = status === 'in-consultation' ? 'inConsultation' : status
    return t(`vitals.doctorStatus.${statusKey}`)
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Patient Header Banner */}
      <Card className="bg-[#E3F2FD] border-[#90CAF9]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-[#1A1F26]">{patient.name}</h1>
              <span className="px-2.5 py-0.5 bg-white text-[#1565C0] text-sm font-semibold rounded-full border border-[#90CAF9]">
                {t('common.id')}: {patient.id}
              </span>
            </div>
            <p className="text-[#5C6772] text-sm">
              {patient.age} {t('common.years')} · {patient.gender === 'Male' ? t('patient.male') : patient.gender === 'Female' ? t('patient.female') : t('patient.other')} · {patient.village} · {t('common.mobile')}: {patient.phone}
            </p>
          </div>
          <div className="flex gap-2">
            {patient.allergies && patient.allergies.length > 0 && (
              <div className="px-3 py-1 bg-[#FFEBEE] text-[#C62828] text-xs font-semibold rounded-lg border border-[#FFCDD2]">
                {t('vitals.allergies')}: {patient.allergies.join(', ')}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Sensor Section Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1A1F26]">{t('vitals.suite')}</h2>
          <p className="text-sm text-[#5C6772]">{t('vitals.description')}</p>
        </div>
        <StatusPill status="online" text={t('vitals.connected')} />
      </div>

      {/* 4 Sensor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Blood Pressure */}
        <VitalsCard
          icon={Activity}
          title={t('vitals.bloodPressure')}
          value={readings.bp.done ? `${readings.bp.systolic}/${readings.bp.diastolic}` : '--/--'}
          unit="mmHg"
          status={readings.bp.status}
          isReading={activeReading === 'bp'}
          onRetry={() => handleSimulateRead('bp')}
        />

        {/* 2. Pulse Oximeter (SpO2) */}
        <VitalsCard
          icon={Wind}
          title={t('vitals.oxygen')}
          value={readings.spo2.done ? `${readings.spo2.value}` : '--'}
          unit="%"
          status={readings.spo2.status}
          isReading={activeReading === 'spo2'}
          onRetry={() => handleSimulateRead('spo2')}
        />

        {/* 3. Electrocardiogram (ECG) */}
        <VitalsCard
          icon={Heart}
          title={t('vitals.ecg')}
          value={readings.ecg.done ? `${readings.ecg.heartRate}` : '--'}
          unit="bpm"
          status={readings.ecg.status}
          isReading={activeReading === 'ecg'}
          onRetry={() => handleSimulateRead('ecg')}
        />

        {/* 4. Spirometry */}
        <VitalsCard
          icon={Zap}
          title={t('vitals.spirometry')}
          value={readings.spirometry.done ? `${readings.spirometry.ratio}` : '--'}
          unit="%"
          status={readings.spirometry.status}
          isReading={activeReading === 'spirometry'}
          onRetry={() => handleSimulateRead('spirometry')}
        />
      </div>

      {/* Action Footer */}
      <Card className="bg-white border-2 border-[#1565C0]/20 shadow-md">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#2E7D32]" size={28} />
              <div>
                <p className="font-bold text-[#1A1F26]">{t('vitals.allCaptured')}</p>
                <p className="text-xs text-[#5C6772]">{t('vitals.savedLocally')}</p>
              </div>
            </div>
            <div className="w-full lg:w-auto lg:min-w-[24rem]">
              <label htmlFor="doctor-selection" className="block text-sm font-semibold text-[#1A1F26] mb-2">
                {t('vitals.chooseDoctor')}
              </label>
              <select
                id="doctor-selection"
                value={selectedDoctorId}
                onChange={(event) => setSelectedDoctorId(event.target.value)}
                className="w-full rounded-xl border-2 border-[#D7E3EF] bg-white px-4 py-3 text-sm text-[#1A1F26] outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              >
                {mockDoctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id} disabled={doctor.status === 'offline'}>
                    {doctor.name} — {doctor.specialization} ({getDoctorStatusLabel(doctor.status)})
                    {doctor.status === 'offline' ? ` · ${t('vitals.unavailable')}` : ''}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-[#5C6772]">{t('vitals.tryAnotherDoctor')}</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="primary" size="lg" onClick={handleConnectDoctor} className="w-full sm:w-auto px-10">
              <Video size={22} />
              {t('vitals.specialist')}
              <span className="text-sm font-normal opacity-90">({selectedDoctor.name})</span>
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
