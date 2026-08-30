import { useNavigate } from 'react-router-dom'
import { Clock, UserPlus, AlertCircle } from 'lucide-react'
import { Button, StatusPill, EmptyState } from '../../components/shared'
import { mockQueue } from '../../data/mockData'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function KioskHome() {
  const navigate = useNavigate()
  const { language, t } = useKioskTranslation()

  const getStatusColor = (status) => {
    const colors = {
      'in-consultation': 'bg-[#E0F2F1] text-[#00897B] border-[#26A69A]',
      'vitals-done': 'bg-[#FFF8E1] text-[#F9A825] border-[#FDD835]',
      'waiting': 'bg-[#E3F2FD] text-[#1565C0] border-[#1E88E5]',
      'registered': 'bg-[#F5F5F5] text-[#5C6772] border-[#9E9E9E]',
    }
    return colors[status] || colors.registered
  }

  const getUrgencyIndicator = (urgency) => {
    if (urgency === 'urgent') return <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C62828] rounded-l-2xl" />
    if (urgency === 'attention') return <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F9A825] rounded-l-2xl" />
    return null
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">{t('home.title')}</h1>
        <p className="text-[#5C6772]">{t('home.locationDate', { date: new Date().toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) })}</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/kiosk/patient-search')}
          className="h-24"
        >
          <UserPlus size={28} />
          <span className="text-xl">{t('kiosk.newPatient')}</span>
        </Button>
        <div className="bg-white rounded-2xl border-2 border-[#E1E6EA] p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-[#5C6772] mb-1">{t('home.totalToday')}</p>
            <p className="text-4xl font-bold text-[#1565C0]">{mockQueue.length}</p>
          </div>
          <Clock size={48} className="text-[#E1E6EA]" />
        </div>
      </div>

      {/* Queue List */}
      {mockQueue.length === 0 ? (
        <EmptyState
          icon={UserPlus}
          title={t('home.noPatients')}
          description={t('home.noPatientsDescription')}
          action={
            <Button variant="primary" onClick={() => navigate('/kiosk/patient-search')}>
              <UserPlus size={20} />
              {t('home.registerFirst')}
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {mockQueue.map((patient) => (
            <div
              key={patient.id}
              className="relative bg-white rounded-2xl border-2 border-[#E1E6EA] p-6 hover:border-[#1565C0] transition-all cursor-pointer group"
              onClick={() => {
                if (patient.status === 'registered') {
                  navigate(`/kiosk/vitals/${patient.patientId}`)
                } else if (patient.status === 'vitals-done') {
                  navigate(`/kiosk/consultation/${patient.patientId}`)
                }
              }}
            >
              {getUrgencyIndicator(patient.urgency)}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 flex-1">
                  {/* Token Number */}
                  <div className="w-16 h-16 bg-[#E3F2FD] rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#1565C0]">{patient.token}</span>
                  </div>

                  {/* Patient Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#1A1F26] mb-1">{patient.patientName}</h3>
                    <div className="flex items-center gap-4 text-sm text-[#5C6772]">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {patient.waitTime}
                      </span>
                      {patient.urgency === 'urgent' && (
                        <span className="flex items-center gap-1 text-[#C62828] font-semibold">
                          <AlertCircle size={14} />
                          {t('home.urgent')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status & Action */}
                <div className="flex items-center gap-4">
                  <StatusPill status={patient.status} text={
                    patient.status === 'in-consultation' ? t('home.inConsultation') :
                    patient.status === 'vitals-done' ? t('home.readyDoctor') :
                    patient.status === 'waiting' ? t('home.waiting') : t('home.registered')
                  } />

                  {(patient.status === 'registered' || patient.status === 'vitals-done') && (
                    <Button 
                      variant={patient.status === 'vitals-done' ? 'primary' : 'outline'} 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (patient.status === 'registered') {
                          navigate(`/kiosk/vitals/${patient.patientId}`)
                        } else if (patient.status === 'vitals-done') {
                          navigate(`/kiosk/consultation/${patient.patientId}`)
                        }
                      }}
                      className="shrink-0 font-semibold"
                    >
                      {patient.status === 'registered' ? t('common.captureVitals') : t('common.connectDoctor')}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
