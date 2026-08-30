import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  ShieldAlert, 
  Lock, 
  User, 
  MapPin, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Building2,
  Sparkles,
  KeyRound,
  CheckCircle
} from 'lucide-react'
import { Button, Input, Card } from '../../components/shared'
import { useAppContext } from '../../context/AppContext'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAppContext()

  const [selectedRole, setSelectedRole] = useState('district-admin') // 'district-admin' | 'systems-admin' | 'auditor'
  const [officerId, setOfficerId] = useState('ADM-VNS-2026-8842')
  const [password, setPassword] = useState('••••••••••••')
  const [district, setDistrict] = useState('Varanasi Rural Division')
  const [showPassword, setShowPassword] = useState(false)
  const [passcode, setPasscode] = useState('849201')
  const [isLoading, setIsLoading] = useState(false)

  const roles = [
    { id: 'district-admin', label: 'District Health Officer', desc: 'Full regional command & kiosk oversight' },
    { id: 'systems-admin', label: 'Systems Administrator', desc: 'Network node & sync management' },
    { id: 'auditor', label: 'Health Ministry Auditor', desc: 'Read-only analytics & compliance logs' },
  ]

  const districts = [
    'Varanasi Rural Division',
    'Mirzapur District Circle',
    'Jaunpur Health Zone',
    'Ghazipur Sub-Region',
    'Chandauli Tele-Health Network',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      login('admin', 'Dr. Ramesh Chandra (DMO)', officerId)
      setIsLoading(false)
      navigate('/admin/dashboard')
    }, 600)
  }

  const handleQuickDemo = () => {
    setIsLoading(true)
    setTimeout(() => {
      login('admin', 'Dr. Ramesh Chandra (DMO)', 'ADM-VNS-2026-8842')
      setIsLoading(false)
      navigate('/admin/dashboard')
    }, 400)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E1] via-[#F7F9FA] to-[#E3F2F1] flex items-start sm:items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Background Subtle Patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#F9A825_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="w-full max-w-5xl grid lg:grid-cols-12 bg-white rounded-3xl border border-[#FFE082] shadow-2xl overflow-hidden relative z-10">
        
        {/* Left Side: Brand & Regional Stats (5 Cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#1A1F26] via-[#2A3441] to-[#12161A] text-white p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#F9A825]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#1565C0]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F9A825]/20 border border-[#F9A825]/40 text-[#FFE082] text-xs font-semibold uppercase tracking-wider mb-6">
              <ShieldCheck size={14} />
              <span>ABDM Compliant · Security Level 4</span>
            </div>

            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-[#F9A825] to-[#E65100] rounded-2xl flex items-center justify-center shadow-lg shadow-[#F9A825]/30">
                <ShieldAlert className="text-white" size={30} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Admin Command</h1>
                <p className="text-sm text-[#FFE082] font-medium">AAROGYA-HUB Central Portal</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Regional telemetry, emergency outbreak alerts, kiosk deployment monitoring, and rural healthcare analytics command portal.
            </p>

            {/* Quick Status Highlights */}
            <div className="space-y-3.5 pt-4 border-t border-slate-700/60">
              <div className="flex items-center gap-3 text-xs text-slate-200">
                <div className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                <span className="font-semibold text-white">24 Kiosks Active</span>
                <span className="text-slate-400">· Varanasi Rural Sector</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-200">
                <div className="w-2 h-2 rounded-full bg-[#2196F3]" />
                <span className="font-semibold text-white">99.8% Sync Rate</span>
                <span className="text-slate-400">· Edge Node Protocol</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-200">
                <div className="w-2 h-2 rounded-full bg-[#FF9800]" />
                <span className="font-semibold text-white">Encrypted Session</span>
                <span className="text-slate-400">· 256-Bit TLS 1.3</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="relative z-10 pt-8 mt-8 border-t border-slate-700/60 text-xs text-slate-400 flex items-center justify-between">
            <span>Govt. of Uttar Pradesh</span>
            <span>v2.4.0-Enterprise</span>
          </div>
        </div>

        {/* Right Side: Login Form (7 Cols) */}
        <div className="lg:col-span-7 p-8 sm:p-10 bg-white flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            
            {/* Title & Quick Demo Option */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1F26]">Officer Authentication</h2>
                <p className="text-sm text-[#5C6772] mt-0.5">Enter official credentials to access command dashboard</p>
              </div>
            </div>

            {/* Quick Demo Sign In Bar */}
            <div className="mb-6 p-3.5 bg-gradient-to-r from-[#FFF8E1] to-[#FFF3E0] rounded-2xl border border-[#FFE082] flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F9A825] text-white flex items-center justify-center font-bold">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E65100]">Testing or Evaluating?</p>
                  <p className="text-[11px] text-[#795548]">Sign in instantly with pre-verified credentials</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleQuickDemo}
                className="px-3.5 py-1.5 bg-[#E65100] hover:bg-[#BF360C] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
              >
                <span>Demo Access</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Role Selection Tabs */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-2">
                  Authorization Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-2.5 text-left rounded-xl border text-xs font-medium transition-all ${
                        selectedRole === role.id
                          ? 'bg-[#FFF8E1] border-[#F9A825] text-[#E65100] font-semibold shadow-xs ring-1 ring-[#F9A825]'
                          : 'border-[#E1E6EA] text-[#5C6772] hover:bg-[#F7F9FA] hover:text-[#1A1F26]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold truncate">{role.label.split(' ')[0]}</span>
                        {selectedRole === role.id && <CheckCircle size={12} className="text-[#E65100]" />}
                      </div>
                      <p className="text-[10px] text-slate-500 truncate">{role.label.split(' ').slice(1).join(' ')}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Division / District Selector */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                  Assigned Region / Zone
                </label>
                <div className="relative">
                  <Building2 size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6772]" />
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#F7F9FA] border border-[#E1E6EA] rounded-xl text-sm font-medium text-[#1A1F26] focus:bg-white focus:border-[#F9A825] focus:ring-2 focus:ring-[#F9A825]/20 transition-all outline-none"
                  >
                    {districts.map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Officer ID */}
              <div>
                <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                  Officer Designation ID
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6772]" />
                  <input
                    type="text"
                    required
                    value={officerId}
                    onChange={(e) => setOfficerId(e.target.value)}
                    placeholder="e.g. ADM-VNS-2026-8842"
                    className="w-full pl-10 pr-4 py-3 bg-[#F7F9FA] border border-[#E1E6EA] rounded-xl text-sm font-mono font-medium text-[#1A1F26] focus:bg-white focus:border-[#F9A825] focus:ring-2 focus:ring-[#F9A825]/20 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Password & Security Passcode Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Password */}
                <div>
                  <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6772]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 bg-[#F7F9FA] border border-[#E1E6EA] rounded-xl text-sm font-medium text-[#1A1F26] focus:bg-white focus:border-[#F9A825] focus:ring-2 focus:ring-[#F9A825]/20 transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6772] hover:text-[#1A1F26]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Security Token / PIN */}
                <div>
                  <label className="block text-xs font-bold text-[#1A1F26] uppercase tracking-wider mb-1.5">
                    2FA Security Passcode
                  </label>
                  <div className="relative">
                    <KeyRound size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6772]" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="6-digit PIN"
                      className="w-full pl-10 pr-4 py-3 bg-[#F7F9FA] border border-[#E1E6EA] rounded-xl text-sm font-mono tracking-widest font-semibold text-[#1A1F26] focus:bg-white focus:border-[#F9A825] focus:ring-2 focus:ring-[#F9A825]/20 transition-all outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-[#5C6772] hover:text-[#1A1F26]">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300 text-[#E65100] focus:ring-[#F9A825]" />
                  <span>Keep session authenticated</span>
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Security reset token requested from State Health IT Department.') }} className="text-[#E65100] font-semibold hover:underline">
                  Reset Passcode?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-[#F9A825] to-[#E65100] hover:from-[#F57F17] hover:to-[#D84315] text-white font-bold text-base rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <ShieldAlert size={20} />
                    <span>Authorize & Open Command Dashboard</span>
                  </>
                )}
              </button>
            </form>

            {/* Back to Home Link */}
            <div className="mt-6 text-center">
              <button
                onClick={() => navigate('/')}
                className="text-xs text-[#5C6772] hover:text-[#1A1F26] font-medium transition-colors"
              >
                ← Return to Platform Gateway
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}