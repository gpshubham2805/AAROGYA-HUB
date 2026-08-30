import { useNavigate } from 'react-router-dom'
import { Heart, Stethoscope, Monitor, ArrowRight } from 'lucide-react'
import { Button } from '../components/shared'
import { useAppContext } from '../context/AppContext'

export default function LandingPage() {
  const navigate = useNavigate()
  const { login } = useAppContext()

  const handleKioskLogin = () => {
    login('health-worker', 'Meera Kumari', 'HW001', 'K001')
    navigate('/kiosk/home')
  }

  const handleConsoleLogin = () => {
    login('doctor', 'Dr. Ananya Rathi', 'D001')
    navigate('/console/dashboard')
  }

  const handleAdminLogin = () => {
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E3F2FD] via-[#F7F9FA] to-[#E0F2F1]">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-[#E1E6EA]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1565C0] rounded-xl flex items-center justify-center">
              <Heart className="text-white" size={28} fill="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#1565C0]">AAROGYA-HUB</h1>
              <p className="text-xs text-[#5C6772]">Rural Healthcare Platform</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#1A1F26] mb-4">
            Redefining Rural Healthcare
          </h2>
          <p className="text-xl text-[#5C6772] max-w-3xl mx-auto">
            An edge-powered, hub-and-spoke telemedicine system connecting village health workers 
            to urban specialists through offline-first kiosks.
          </p>
        </div>

        {/* Interface Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Kiosk Interface */}
          <div className="bg-white rounded-2xl p-8 border-2 border-[#E1E6EA] hover:border-[#1565C0] transition-all shadow-lg hover:shadow-xl flex flex-col">
            <div className="w-16 h-16 bg-[#E3F2FD] rounded-2xl flex items-center justify-center mb-4">
              <Stethoscope className="text-[#1565C0]" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#1A1F26] mb-3">Kiosk App</h3>
            <p className="text-[#5C6772] mb-6 leading-relaxed">
              For health workers operating village kiosks. Offline-first patient registration, 
              vitals capture, and consultation management.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6772]">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Patient queue & registration
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Vitals capture (BP, SpO₂, ECG)
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Video/audio consultation
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Offline sync & print
              </li>
            </ul>
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleKioskLogin}
              className="group mt-auto"
            >
              Enter Kiosk Mode
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Specialist Console */}
          <div className="bg-white rounded-2xl p-8 border-2 border-[#E1E6EA] hover:border-[#00897B] transition-all shadow-lg hover:shadow-xl flex flex-col">
            <div className="w-16 h-16 bg-[#E0F2F1] rounded-2xl flex items-center justify-center mb-4">
              <Monitor className="text-[#00897B]" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#1A1F26] mb-3">Specialist Console</h3>
            <p className="text-[#5C6772] mb-6 leading-relaxed">
              For doctors providing remote consultations. Fast queue management, live vitals, 
              and compliant e-prescriptions.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6772]">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Live patient queue
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Case view with history
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Adaptive video call
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Structured e-prescription
              </li>
            </ul>
            <Button 
              variant="secondary" 
              fullWidth 
              onClick={handleConsoleLogin}
              className="group mt-auto"
            >
              Enter Console
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Admin Dashboard */}
          <div className="bg-white rounded-2xl p-8 border-2 border-[#E1E6EA] hover:border-[#F9A825] transition-all shadow-lg hover:shadow-xl flex flex-col">
            <div className="w-16 h-16 bg-[#FFF8E1] rounded-2xl flex items-center justify-center mb-4">
              <Monitor className="text-[#F9A825]" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#1A1F26] mb-3">Admin Dashboard</h3>
            <p className="text-[#5C6772] mb-6 leading-relaxed">
              For PHC and district administrators. Monitor kiosk network, track consultations, 
              and manage health workers.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6772]">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Kiosk network map
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Consultation analytics
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Outage alerts
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#4CAF50] rounded-full" />
                Health worker mgmt
              </li>
            </ul>
            <Button 
              variant="outline" 
              fullWidth 
              onClick={handleAdminLogin}
              className="group mt-auto"
            >
              Enter Admin
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl p-8 border border-[#E1E6EA] shadow-sm">
          <h3 className="text-2xl font-bold text-[#1A1F26] mb-6 text-center">Core Features</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#1565C0] mb-2">Offline-First</div>
              <p className="text-sm text-[#5C6772]">Works without internet, syncs on reconnect</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00897B] mb-2">Multi-Lingual</div>
              <p className="text-sm text-[#5C6772]">Icons + local language for low-literacy users</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F9A825] mb-2">Adaptive Video</div>
              <p className="text-sm text-[#5C6772]">Auto-fallback to audio on weak network</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#2E7D32] mb-2">Compliant</div>
              <p className="text-sm text-[#5C6772]">MCI-guideline validated prescriptions</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-[#5C6772] text-sm">
        <p>AAROGYA-HUB v1.0 · UI/UX Implementation-Ready · 2026</p>
      </footer>
    </div>
  )
}
