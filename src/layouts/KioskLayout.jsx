import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { Home, UserPlus, Activity, Video, FileText, RefreshCw, Settings, LogOut } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { ConnectivityBadge } from '../components/shared'
import { useKioskTranslation } from '../i18n/kioskTranslations'

export default function KioskLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, isOnline, isSyncing, pendingSyncCount } = useAppContext()
  const { t } = useKioskTranslation()

  const workerName = user.name || 'Sunita Devi (ASHA)'
  const kioskId = user.kioskId || 'K-104 (Chandpur)'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const tabs = [
    { path: '/kiosk/home', label: t('kiosk.queue'), icon: Home },
    { path: '/kiosk/patient-search', label: t('kiosk.newPatient'), icon: UserPlus },
    { path: '/kiosk/sync', label: t('kiosk.sync'), icon: RefreshCw, badge: pendingSyncCount },
    { path: '/kiosk/settings', label: t('kiosk.settings'), icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-[#F7F9FA] kiosk-mode">
      {/* Header */}
      <header className="bg-white border-b border-[#E1E6EA] px-6 py-4 sticky top-0 z-30 shadow-xs">
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1565C0] rounded-xl flex items-center justify-center shadow-xs">
              <Activity className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1565C0]">{t('kiosk.title')}</h1>
              <p className="text-sm text-[#5C6772] font-medium">{workerName} · {kioskId}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ConnectivityBadge 
              isOnline={isOnline} 
              isSyncing={isSyncing} 
              pendingCount={pendingSyncCount}
            />
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-[#C62828] hover:bg-[#FFEBEE] rounded-xl transition-colors font-medium text-sm border border-transparent hover:border-[#FFCDD2]"
            >
              <LogOut size={18} />
              <span>{t('common.logout')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 lg:p-8 pb-32 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#E1E6EA] px-6 py-4 shadow-lg z-40">
        <div className="flex items-center justify-around max-w-4xl mx-auto">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path
            const Icon = tab.icon
            
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex flex-col items-center gap-1 px-6 py-3 rounded-xl transition-all relative ${
                  isActive 
                    ? 'bg-[#E3F2FD] text-[#1565C0]' 
                    : 'text-[#5C6772] hover:bg-[#F7F9FA]'
                }`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-sm font-medium ${isActive ? 'font-semibold' : ''}`}>
                  {tab.label}
                </span>
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C62828] text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {tab.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
