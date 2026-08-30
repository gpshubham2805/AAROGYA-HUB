import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, FileText, User, LogOut, Stethoscope } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function ConsoleLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAppContext()

  const doctorName = user.name || 'Dr. Ananya Rathi'
  const doctorReg = user.id || 'RMP-MH-45678'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { path: '/console/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/console/records', label: 'Patient Records', icon: FileText },
    { path: '/console/profile', label: 'Doctor Profile', icon: User },
  ]

  return (
    <div className="min-h-screen bg-[#F4F7F9] flex text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 h-screen sticky top-0 bg-white border-r border-[#E1E6EA] flex flex-col shrink-0 shadow-sm z-20 overflow-y-auto select-none">
        {/* Logo Header */}
        <div className="p-5 border-b border-[#E1E6EA] bg-gradient-to-r from-[#00897B]/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00897B] rounded-xl flex items-center justify-center shadow-sm">
              <Stethoscope className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-base font-bold text-[#1A1F26]">Specialist Console</h1>
              <p className="text-xs text-[#00897B] font-medium">AAROGYA-HUB Tele-Health</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path) || 
              (item.path === '/console/records' && location.pathname.startsWith('/console/case'))
            const Icon = item.icon
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#E0F2F1] text-[#00695C] font-semibold shadow-xs border border-[#B2DFDB]'
                    : 'text-[#5C6772] hover:bg-[#F7F9FA] hover:text-[#1A1F26] border border-transparent'
                }`}
              >
                <Icon size={19} className={isActive ? 'text-[#00695C]' : 'text-[#5C6772]'} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-[#E1E6EA] bg-[#FAFBFD]">
          <div className="bg-white rounded-xl p-3.5 border border-[#E1E6EA] shadow-xs mb-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 bg-[#00897B] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-xs">
                {doctorName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[#1A1F26] truncate">{doctorName}</p>
                <p className="text-xs text-[#5C6772] font-mono">{doctorReg}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <span className="text-[#5C6772]">Status:</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#2E7D32]">
                <span className="w-2 h-2 bg-[#4CAF50] rounded-full animate-pulse" />
                Available Online
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-[#C62828] hover:bg-[#FFEBEE] hover:border-[#FFCDD2] border border-transparent rounded-xl transition-all font-medium text-sm"
          >
            <LogOut size={17} />
            <span>Switch Role / Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
