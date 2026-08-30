import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, UserPlus, Phone, User } from 'lucide-react'
import { Button, Input, Card, EmptyState } from '../../components/shared'
import { mockPatients } from '../../data/mockData'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function PatientSearch() {
  const navigate = useNavigate()
  const { t } = useKioskTranslation()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showRegisterForm, setShowRegisterForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phone: '',
    village: 'Chandpur',
  })

  const handleSearch = () => {
    if (!searchQuery) {
      setSearchResults([])
      return
    }
    
    const results = mockPatients.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery) ||
      p.aadhaarLast4.includes(searchQuery)
    )
    setSearchResults(results)
  }

  const handleSelectPatient = (patient) => {
    navigate(`/kiosk/vitals/${patient.id}`)
  }

  const handleRegister = (e) => {
    e.preventDefault()
    // In real app, this would save to backend
    const newPatientId = 'P' + String(mockPatients.length + 1).padStart(3, '0')
    navigate(`/kiosk/vitals/${newPatientId}`)
  }

  if (showRegisterForm) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">{t('patient.registerTitle')}</h1>
          <p className="text-[#5C6772]">{t('patient.registerDescription')}</p>
        </div>

        <Card>
          <form onSubmit={handleRegister} className="space-y-6">
            <Input
              label={t('patient.fullName')}
              placeholder={t('patient.fullNamePlaceholder')}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label={t('patient.age')}
                type="number"
                placeholder={t('patient.agePlaceholder')}
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
              
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-[#1A1F26]">{t('patient.gender')}</label>
                <select
                  className="px-4 py-3 rounded-xl border border-[#E1E6EA] bg-white focus:outline-none focus:ring-2 focus:ring-[#1565C0] focus:border-transparent"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  required
                >
                  <option value="Male">{t('patient.male')}</option>
                  <option value="Female">{t('patient.female')}</option>
                  <option value="Other">{t('patient.other')}</option>
                </select>
              </div>
            </div>

            <Input
              label={t('patient.phone')}
              type="tel"
              placeholder={t('patient.phonePlaceholder')}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              pattern="[0-9]{10}"
              required
            />

            <Input
              label={t('patient.village')}
              placeholder={t('patient.villagePlaceholder')}
              value={formData.village}
              onChange={(e) => setFormData({ ...formData, village: e.target.value })}
            />

            <div className="flex gap-3 pt-4">
              <Button variant="ghost" fullWidth onClick={() => setShowRegisterForm(false)}>
                {t('common.cancel')}
              </Button>
              <Button type="submit" variant="primary" fullWidth>
                <UserPlus size={20} />
                {t('common.registerCaptureVitals')}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">{t('patient.searchTitle')}</h1>
        <p className="text-[#5C6772]">{t('patient.searchDescription')}</p>
      </div>

      {/* Search Box */}
      <div className="mb-6">
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder={t('patient.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button variant="primary" onClick={handleSearch} className="px-8">
            <Search size={20} />
            {t('common.search')}
          </Button>
        </div>
      </div>

      {/* Search Results */}
      {searchQuery && searchResults.length === 0 ? (
        <EmptyState
          icon={User}
          title={t('patient.notFound')}
          description={t('patient.notFoundDescription')}
          action={
            <Button variant="primary" onClick={() => setShowRegisterForm(true)}>
              <UserPlus size={20} />
              {t('common.registerNewPatient')}
            </Button>
          }
        />
      ) : searchResults.length > 0 ? (
        <div className="space-y-3">
          <p className="text-sm text-[#5C6772]">{t('patient.found', { count: searchResults.length })}</p>
          {searchResults.map((patient) => (
            <Card
              key={patient.id}
              className="hover:border-[#1565C0] cursor-pointer transition-all"
              onClick={() => handleSelectPatient(patient)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#E3F2FD] rounded-full flex items-center justify-center">
                    <User size={24} className="text-[#1565C0]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1F26]">{patient.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-[#5C6772]">
                      <span>{patient.age} {t('patient.years')}, {patient.gender === 'Male' ? t('patient.male') : patient.gender === 'Female' ? t('patient.female') : t('patient.other')}</span>
                      <span className="flex items-center gap-1">
                        <Phone size={12} />
                        {patient.phone}
                      </span>
                      <span>{t('common.id')}: {patient.id}</span>
                    </div>
                    <p className="text-xs text-[#5C6772] mt-1">
                      {patient.village} · {t('patient.registered')} {patient.registeredDate}
                    </p>
                  </div>
                </div>
                <Button variant="ghost">{t('common.select')}</Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Search size={64} className="text-[#E1E6EA] mx-auto mb-4" />
          <p className="text-[#5C6772] mb-6">{t('patient.searchPrompt')}</p>
          <Button variant="outline" onClick={() => setShowRegisterForm(true)}>
            <UserPlus size={20} />
            {t('common.registerNewPatient')}
          </Button>
        </div>
      )}
    </div>
  )
}
