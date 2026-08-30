import { useEffect, useState } from 'react'
import { Globe, Monitor, HelpCircle, Info, Settings as SettingsIcon, MapPin, User, Save } from 'lucide-react'
import { Button, Card, Input } from '../../components/shared'
import { useApp } from '../../context/AppContext'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function Settings() {
  const { user, language, setLanguage } = useApp()
  const { t } = useKioskTranslation()
  const [selectedLanguage, setSelectedLanguage] = useState(language)
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    setSelectedLanguage(language)
  }, [language])

  const languages = [
    { code: 'en', name: t('settings.english'), nativeName: 'English' },
    { code: 'hi', name: t('settings.hindi'), nativeName: 'हिंदी' },
  ]

  const handleSaveSettings = () => {
    setLanguage(selectedLanguage)
    alert(t('settings.saved'))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">{t('settings.title')}</h1>
        <p className="text-[#5C6772]">{t('settings.description')}</p>
      </div>

      {/* Kiosk Identity Card */}
      <Card className="bg-[#E3F2FD] border-[#90CAF9]">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-[#1565C0] text-white rounded-2xl">
            <Monitor size={32} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-[#1A1F26]">{t('settings.identity')}</h3>
            <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
              <div>
                <span className="text-[#5C6772] text-xs">{t('settings.kioskId')}</span>
                <p className="font-mono font-bold text-[#1565C0]">{user.kioskId || 'K001'}</p>
              </div>
              <div>
                <span className="text-[#5C6772] text-xs">{t('settings.location')}</span>
                <p className="font-bold text-[#1A1F26]">Chandpur PHC, Varanasi</p>
              </div>
              <div>
                <span className="text-[#5C6772] text-xs">{t('settings.healthWorker')}</span>
                <p className="font-bold text-[#1A1F26]">{user.name}</p>
              </div>
              <div>
                <span className="text-[#5C6772] text-xs">{t('settings.mac')}</span>
                <p className="font-mono text-xs text-[#5C6772]">AA:BB:CC:DD:EE:01</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Language Selection */}
      <Card className="bg-white border-[#E1E6EA] space-y-4">
        <div className="flex items-center gap-2">
          <Globe size={24} className="text-[#1565C0]" />
          <h3 className="font-bold text-lg text-[#1A1F26]">{t('settings.languageTitle')}</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {languages.map(lang => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedLanguage === lang.code
                  ? 'border-[#1565C0] bg-[#E3F2FD]'
                  : 'border-[#E1E6EA] bg-white hover:border-[#90CAF9]'
              }`}
            >
              <p className="font-bold text-[#1A1F26]">{lang.name}</p>
              <p className="text-sm text-[#5C6772]">{lang.nativeName}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* System Information */}
      <Card className="bg-white border-[#E1E6EA] space-y-4">
        <div className="flex items-center gap-2">
          <Info size={24} className="text-[#1565C0]" />
          <h3 className="font-bold text-lg text-[#1A1F26]">{t('settings.systemInfo')}</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-[#5C6772] block mb-1">{t('settings.appVersion')}</span>
            <span className="font-mono font-bold text-[#1A1F26]">v1.0.0-beta</span>
          </div>
          <div>
            <span className="text-[#5C6772] block mb-1">{t('settings.buildDate')}</span>
            <span className="font-mono font-bold text-[#1A1F26]">2026-08-20</span>
          </div>
          <div>
            <span className="text-[#5C6772] block mb-1">{t('settings.backendApi')}</span>
            <span className="font-mono font-bold text-[#1A1F26]">https://api.aarogyahub.in</span>
          </div>
          <div>
            <span className="text-[#5C6772] block mb-1">{t('settings.localDb')}</span>
            <span className="font-mono font-bold text-[#1A1F26]">2.4 MB (IndexedDB)</span>
          </div>
        </div>
      </Card>

      {/* Help Section */}
      <Card className="bg-white border-[#E1E6EA] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle size={24} className="text-[#1565C0]" />
            <h3 className="font-bold text-lg text-[#1A1F26]">{t('settings.helpTitle')}</h3>
          </div>
          <Button variant="ghost" onClick={() => setShowHelp(!showHelp)}>
            {showHelp ? t('common.hide') : t('common.show')}
          </Button>
        </div>

        {showHelp && (
          <div className="space-y-3 p-4 bg-[#F5F7FA] rounded-xl text-sm">
            <div className="border-l-4 border-[#1565C0] pl-3">
              <h4 className="font-bold text-[#1A1F26] mb-1">{t('settings.captureVitals')}</h4>
              <p className="text-[#5C6772]" dangerouslySetInnerHTML={{ __html: t('settings.captureVitalsHelp') }} />
            </div>

            <div className="border-l-4 border-[#00897B] pl-3">
              <h4 className="font-bold text-[#1A1F26] mb-1">{t('settings.videoHelpTitle')}</h4>
              <p className="text-[#5C6772]" dangerouslySetInnerHTML={{ __html: t('settings.videoHelp') }} />
            </div>

            <div className="border-l-4 border-[#F9A825] pl-3">
              <h4 className="font-bold text-[#1A1F26] mb-1">{t('settings.offlineHelpTitle')}</h4>
              <p className="text-[#5C6772]" dangerouslySetInnerHTML={{ __html: t('settings.offlineHelp') }} />
            </div>
          </div>
        )}
      </Card>

      {/* Save Settings Button */}
      <div className="flex justify-end">
        <Button variant="primary" size="lg" onClick={handleSaveSettings}>
          <Save size={20} />
          {t('common.save')}
        </Button>
      </div>
    </div>
  )
}
