import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

// Alias for convenience
export const useApp = useAppContext

export const AppProvider = ({ children }) => {
  // Connectivity state
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)
  const [pendingSyncCount, setPendingSyncCount] = useState(0)

  // Keep the last selected doctor available for the next consultation.
  const [connectedDoctorId, setConnectedDoctorId] = useState(() => {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem('aarogya-connected-doctor') || null
  })

  // User/Auth state
  const [user, setUser] = useState({
    role: null, // 'health-worker' | 'doctor' | 'admin'
    name: '',
    id: '',
    kioskId: '',
  })

  // Current interface mode
  const [interfaceMode, setInterfaceMode] = useState('kiosk') // 'kiosk' | 'console' | 'admin'

  // Language
  const [language, setLanguageState] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return window.localStorage.getItem('aarogya-language') === 'hi' ? 'hi' : 'en'
  })

  const setLanguage = (nextLanguage) => {
    const supportedLanguage = nextLanguage === 'hi' ? 'hi' : 'en'
    setLanguageState(supportedLanguage)
    window.localStorage.setItem('aarogya-language', supportedLanguage)
    document.documentElement.lang = supportedLanguage
  }

  const rememberConnectedDoctor = (doctorId) => {
    if (!doctorId) return
    setConnectedDoctorId(doctorId)
    window.localStorage.setItem('aarogya-connected-doctor', doctorId)
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  // Simulate connectivity changes
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Simulate sync process
  const triggerSync = () => {
    if (!isOnline) return
    setIsSyncing(true)
    setTimeout(() => {
      setIsSyncing(false)
      setPendingSyncCount(0)
    }, 3000)
  }

  // Login simulation
  const login = (role, name, id, kioskId = '') => {
    setUser({ role, name, id, kioskId })
    if (role === 'health-worker') setInterfaceMode('kiosk')
    else if (role === 'doctor') setInterfaceMode('console')
    else if (role === 'admin') setInterfaceMode('admin')
  }

  const logout = () => {
    setUser({ role: null, name: '', id: '', kioskId: '' })
    setInterfaceMode('kiosk')
  }

  const value = {
    isOnline,
    isSyncing,
    pendingSyncCount,
    setPendingSyncCount,
    triggerSync,
    user,
    login,
    logout,
    interfaceMode,
    setInterfaceMode,
    language,
    setLanguage,
    connectedDoctorId,
    rememberConnectedDoctor,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
