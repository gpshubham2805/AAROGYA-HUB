import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, MapPin, BarChart3, Bell, LogOut, ShieldAlert } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAppContext()

  const adminName = user.name || 'Admin Officer'
  const regionName = 'Varanasi Rural Division'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { path: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
    { path: '/admin/kiosks', label: 'Kiosk Network', icon: MapPin },
    { path: '/admin/analytics', label: 'Health Analytics', icon: BarChart3 },
    { path: '/admin/alerts', label: 'Outbreak Alerts', icon: Bell },
  ]

  return (
    <div className="min-h-screen bg-[#F4F7F9] flex text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 h-screen sticky top-0 bg-white border-r border-[#E1E6EA] flex flex-col shrink-0 shadow-sm z-20 overflow-y-auto select-none">
        {/* Logo */}
        <div className="p-5 border-b border-[#E1E6EA] bg-gradient-to-r from-[#F9A825]/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F9A825] rounded-xl flex items-center justify-center shadow-sm">
              <ShieldAlert className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-base font-bold text-[#1A1F26]">Admin Command</h1>
              <p className="text-xs text-[#E65100] font-medium">AAROGYA-HUB Control</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path)
            const Icon = item.icon
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#FFF8E1] text-[#E65100] font-semibold border border-[#FFE082] shadow-xs'
                    : 'text-[#5C6772] hover:bg-[#F7F9FA] hover:text-[#1A1F26] border border-transparent'
                }`}
              >
                <Icon size={19} className={isActive ? 'text-[#E65100]' : 'text-[#5C6772]'} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-[#E1E6EA] bg-[#FAFBFD]">
          <div className="bg-white rounded-xl p-3.5 border border-[#E1E6EA] shadow-xs mb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F9A825] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-xs">
                {adminName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[#1A1F26] truncate">{adminName}</p>
                <p className="text-xs text-[#5C6772] truncate">{regionName}</p>
              </div>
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
