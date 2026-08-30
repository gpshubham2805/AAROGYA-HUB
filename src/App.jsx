import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import SplashScreen from './components/ui/SplashScreen'
import LandingPage from './pages/LandingPage'
import KioskLayout from './layouts/KioskLayout'
import ConsoleLayout from './layouts/ConsoleLayout'
import AdminLayout from './layouts/AdminLayout'

// Kiosk Pages
import KioskHome from './pages/kiosk/Home'
import PatientSearch from './pages/kiosk/PatientSearch'
import VitalsCapture from './pages/kiosk/VitalsCapture'
import Consultation from './pages/kiosk/Consultation'
import PrescriptionView from './pages/kiosk/PrescriptionView'
import SyncCenter from './pages/kiosk/SyncCenter'
import KioskSettings from './pages/kiosk/Settings'

// Console Pages
import ConsoleDashboard from './pages/console/Dashboard'
import CaseView from './pages/console/CaseView'
import ConsoleRecords from './pages/console/Records'
import ConsoleProfile from './pages/console/Profile'

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/Dashboard'
import AdminKiosks from './pages/admin/Kiosks'
import AdminAnalytics from './pages/admin/Analytics'
import AdminAlerts from './pages/admin/Alerts'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const mainElements = document.querySelectorAll('main')
    mainElements.forEach(el => {
      el.scrollTop = 0
    })
  }, [pathname])
  return null
}

function StartupBoundary({ children }) {
  const [isReady, setIsReady] = useState(false)
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    setIsReady(true)
  }, [])

  return (
    <>
      {showSplash && (
        <SplashScreen
          isReady={isReady}
          status="Starting AAROGYA-HUB…"
          minimumDisplayMs={600}
          transitionDurationMs={200}
          onExited={() => setShowSplash(false)}
        />
      )}
      <div aria-hidden={showSplash} inert={showSplash}>
        {children}
      </div>
    </>
  )
}

function App() {
  return (
    <AppProvider>
      <StartupBoundary>
        <ScrollToTop />
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Kiosk Interface */}
          <Route path="/kiosk" element={<KioskLayout />}>
            <Route index element={<Navigate to="/kiosk/home" replace />} />
            <Route path="home" element={<KioskHome />} />
            <Route path="patient-search" element={<PatientSearch />} />
            <Route path="vitals/:patientId" element={<VitalsCapture />} />
            <Route path="consultation/:patientId" element={<Consultation />} />
            <Route path="prescription/:patientId" element={<PrescriptionView />} />
            <Route path="sync" element={<SyncCenter />} />
            <Route path="settings" element={<KioskSettings />} />
          </Route>

          {/* Specialist Console */}
          <Route path="/console" element={<ConsoleLayout />}>
            <Route index element={<Navigate to="/console/dashboard" replace />} />
            <Route path="dashboard" element={<ConsoleDashboard />} />
            <Route path="case/:patientId" element={<CaseView />} />
            <Route path="records" element={<ConsoleRecords />} />
            <Route path="profile" element={<ConsoleProfile />} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="kiosks" element={<AdminKiosks />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="alerts" element={<AdminAlerts />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </StartupBoundary>
    </AppProvider>
  )
}

export default App
