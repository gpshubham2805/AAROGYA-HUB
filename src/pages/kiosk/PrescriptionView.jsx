import { useParams, useNavigate } from 'react-router-dom'
import { Printer, Send, CheckCircle, Sun, Moon, Calendar, AlertCircle, ArrowLeft, Shield } from 'lucide-react'
import { Button, Card, StatusPill } from '../../components/shared'
import { mockPatients, mockPrescriptions } from '../../data/mockData'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function PrescriptionView() {
  const { patientId, id } = useParams()
  const navigate = useNavigate()
  const targetId = patientId || id
  const { t } = useKioskTranslation()
  const patient = mockPatients.find(p => p.id === targetId) || mockPatients[0]
  const rx = mockPrescriptions[0]

  const handlePrint = () => {
    window.print()
  }

  const handleFinish = () => {
    navigate('/kiosk')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar with actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Button variant="ghost" onClick={() => navigate('/kiosk')}>
          <ArrowLeft size={20} />
          {t('prescription.back')}
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handlePrint}>
            <Printer size={20} />
            {t('prescription.print')}
          </Button>
          <Button variant="secondary">
            <Send size={20} />
            {t('prescription.sms')}
          </Button>
          <Button variant="primary" onClick={handleFinish}>
            <CheckCircle size={20} />
            {t('prescription.complete')}
          </Button>
        </div>
      </div>

      {/* Printable Digital Prescription Document */}
      <div className="bg-white p-8 rounded-2xl border-2 border-[#1565C0]/30 shadow-xl space-y-8 font-sans print:shadow-none print:border-none">
        {/* Header Section */}
        <div className="flex justify-between items-start border-b-2 border-[#1565C0] pb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1565C0] tracking-tight">{t('prescription.title')}</h1>
            <p className="text-xs text-[#5C6772] font-semibold mt-1">{t('prescription.node')}</p>
          </div>
          <div className="text-right">
            <h2 className="text-lg font-bold text-[#1A1F26]">{rx.doctorName}</h2>
            <p className="text-xs text-[#1565C0] font-mono font-semibold">{rx.doctorRmpId}</p>
            <p className="text-xs text-[#5C6772]">{t('prescription.specialist')}</p>
          </div>
        </div>

        {/* Patient Details & Date Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#F5F7FA] rounded-xl text-sm border border-[#E1E6EA]">
          <div>
            <span className="text-[#5C6772] text-xs block font-semibold">{t('prescription.patientName')}</span>
            <span className="font-bold text-[#1A1F26]">{patient.name}</span>
          </div>
          <div>
            <span className="text-[#5C6772] text-xs block font-semibold">{t('prescription.ageGender')}</span>
            <span className="font-bold text-[#1A1F26]">{patient.age} {t('common.years')} / {patient.gender === 'Male' ? t('patient.male') : patient.gender === 'Female' ? t('patient.female') : t('patient.other')}</span>
          </div>
          <div>
            <span className="text-[#5C6772] text-xs block font-semibold">{t('prescription.patientId')}</span>
            <span className="font-bold font-mono text-[#1565C0]">{patient.id}</span>
          </div>
          <div>
            <span className="text-[#5C6772] text-xs block font-semibold">{t('prescription.date')}</span>
            <span className="font-bold text-[#1A1F26]">{rx.date}</span>
          </div>
        </div>

        {/* Diagnosis Banner */}
        <div className="p-4 bg-[#E3F2FD] rounded-xl border border-[#90CAF9]">
          <span className="text-xs font-bold text-[#1565C0] tracking-wide uppercase block mb-1">{t('prescription.diagnosis')}</span>
          <p className="text-lg font-bold text-[#1A1F26]">{rx.diagnosis}</p>
        </div>

        {/* Medicines List Table */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26] flex items-center gap-2">
            <span className="text-[#1565C0] font-mono text-xl font-black">Rx</span>
            {t('prescription.medications')}
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E1E6EA] text-xs text-[#5C6772] uppercase tracking-wider font-semibold">
                  <th className="py-3 px-2">{t('prescription.medicineName')}</th>
                  <th className="py-3 px-2">{t('prescription.dosage')}</th>
                  <th className="py-3 px-2">{t('prescription.frequency')}</th>
                  <th className="py-3 px-2">{t('prescription.timing')}</th>
                  <th className="py-3 px-2 text-right">{t('prescription.duration')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6EA] text-sm">
                {rx.medicines.map((med, index) => (
                  <tr key={index} className="hover:bg-[#F5F7FA]">
                    <td className="py-4 px-2 font-bold text-[#1A1F26]">{med.name}</td>
                    <td className="py-4 px-2 font-mono text-[#1565C0]">{med.dose}</td>
                    <td className="py-4 px-2">{med.frequency}</td>
                    <td className="py-4 px-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFF8E1] text-[#F9A825] rounded-md font-semibold text-xs border border-[#FFE082]">
                        <Sun size={14} />
                        {t('prescription.morning')}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-right font-semibold text-[#1A1F26]">{med.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Advice & Follow Up */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E1E6EA]">
          <div className="p-4 bg-[#F5F7FA] rounded-xl border border-[#E1E6EA] space-y-2">
            <h4 className="font-bold text-[#1A1F26] text-sm flex items-center gap-2">
              <AlertCircle size={16} className="text-[#1565C0]" />
              {t('prescription.advice')}
            </h4>
            <p className="text-sm text-[#5C6772]">{rx.advice}</p>
          </div>

          <div className="p-4 bg-[#E8F5E9] rounded-xl border border-[#A5D6A7] space-y-2">
            <h4 className="font-bold text-[#2E7D32] text-sm flex items-center gap-2">
              <Calendar size={16} />
              {t('prescription.followUp')}
            </h4>
            <p className="text-lg font-bold text-[#2E7D32]">{rx.followUp}</p>
          </div>
        </div>

        {/* Footer with Digital Signature Stamp */}
        <div className="flex justify-between items-end pt-8 border-t-2 border-[#1565C0]">
          <div className="flex items-center gap-2 text-xs text-[#5C6772]">
            <Shield size={16} className="text-[#1565C0]" />
            {t('prescription.validRecord')}
          </div>

          <div className="text-center p-3 border-2 border-dashed border-[#1565C0] rounded-xl bg-[#E3F2FD]/50">
            <div className="w-8 h-8 bg-[#1565C0] text-white rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-bold">
              ✓
            </div>
            <p className="text-xs font-bold text-[#1565C0]">{t('prescription.signed')}</p>
            <p className="text-[10px] text-[#5C6772] font-mono">{rx.doctorName} ({rx.doctorRmpId})</p>
          </div>
        </div>
      </div>
    </div>
  )
}
