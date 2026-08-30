import React from 'react'
import clsx from 'clsx'
import { useKioskTranslation } from '../../i18n/kioskTranslations'
import { 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle, 
  X, 
  Info, 
  AlertCircle 
} from 'lucide-react'

// Primary Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  disabled = false, 
  onClick,
  className,
  ...props 
}) => {
  const baseStyles = 'font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
  
  const variants = {
    primary: 'bg-[#1565C0] text-white hover:bg-[#0D47A1] active:scale-95',
    secondary: 'bg-[#00897B] text-white hover:bg-[#00796B] active:scale-95',
    danger: 'bg-[#C62828] text-white hover:bg-[#B71C1C] active:scale-95',
    ghost: 'bg-transparent text-[#1565C0] hover:bg-[#E3F2FD] active:scale-95',
    outline: 'bg-transparent border-2 border-[#1565C0] text-[#1565C0] hover:bg-[#E3F2FD] active:scale-95',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-base min-h-[48px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]',
  }
  
  return (
    <button
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

// Status Pill Component
export const StatusPill = ({ status, text, icon: Icon, className }) => {
  const statusColors = {
    online: 'bg-[#E8F5E9] text-[#2E7D32] border-[#4CAF50]',
    offline: 'bg-[#F5F5F5] text-[#5C6772] border-[#9E9E9E]',
    syncing: 'bg-[#FFF8E1] text-[#F9A825] border-[#FDD835]',
    normal: 'bg-[#E8F5E9] text-[#2E7D32] border-[#4CAF50]',
    attention: 'bg-[#FFF8E1] text-[#F9A825] border-[#FDD835]',
    urgent: 'bg-[#FFEBEE] text-[#C62828] border-[#EF5350]',
    waiting: 'bg-[#E3F2FD] text-[#1565C0] border-[#1E88E5]',
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
        statusColors[status] || statusColors.normal,
        className
      )}
    >
      {Icon && <Icon size={14} />}
      {text}
    </span>
  )
}

// Vitals Card Component
export const VitalsCard = ({ 
  title, 
  value, 
  unit, 
  status = 'normal', 
  icon: Icon, 
  timestamp,
  onClick,
  className 
}) => {
  const statusBorder = {
    normal: 'border-[#4CAF50] bg-[#E8F5E9]/30',
    attention: 'border-[#FDD835] bg-[#FFF8E1]/30',
    urgent: 'border-[#EF5350] bg-[#FFEBEE]/30 animate-pulse',
  }

  const statusText = {
    normal: 'text-[#2E7D32]',
    attention: 'text-[#F9A825]',
    urgent: 'text-[#C62828] font-bold',
  }

  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white rounded-2xl p-5 border-2 transition-all duration-200 shadow-sm',
        statusBorder[status],
        onClick && 'cursor-pointer hover:shadow-md hover:scale-[1.02]',
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={20} className={statusText[status]} />}
          <h4 className="text-sm font-semibold text-[#5C6772] uppercase tracking-wider">{title}</h4>
        </div>
        {status === 'urgent' && <AlertTriangle size={18} className="text-[#C62828]" />}
      </div>

      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-3xl font-bold text-[#1A1F26]">{value}</span>
        {unit && <span className="text-sm font-medium text-[#5C6772]">{unit}</span>}
      </div>

      {timestamp && (
        <p className="text-xs text-[#5C6772] flex items-center justify-between">
          <span>Captured: {timestamp}</span>
          <span className={clsx('capitalize font-medium', statusText[status])}>{status}</span>
        </p>
      )}
    </div>
  )
}

// Connectivity Badge Component
export const ConnectivityBadge = ({ isOnline, isSyncing, pendingCount = 0 }) => {
  const { t } = useKioskTranslation()

  if (isSyncing) {
    return (
      <div className="flex items-center gap-2 bg-[#FFF8E1] border border-[#FDD835] px-4 py-2 rounded-xl text-[#F9A825] text-sm font-medium animate-pulse">
        <RefreshCw size={16} className="animate-spin" />
        <span>{t('connectivity.syncing', { count: pendingCount })}</span>
      </div>
    )
  }

  if (!isOnline) {
    return (
      <div className="flex items-center gap-2 bg-[#FFEBEE] border border-[#EF5350] px-4 py-2 rounded-xl text-[#C62828] text-sm font-medium">
        <WifiOff size={16} />
        <span>{t('connectivity.offline', { count: pendingCount })}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-[#E8F5E9] border border-[#4CAF50] px-4 py-2 rounded-xl text-[#2E7D32] text-sm font-medium">
      <Wifi size={16} />
      <span>{t('common.online')}</span>
    </div>
  )
}

// Card Component
export const Card = ({ children, className, title, action, ...props }) => {
  return (
    <div
      className={clsx(
        'bg-white rounded-2xl border border-[#E1E6EA] p-6 shadow-sm',
        className
      )}
      {...props}
    >
      {(title || action) && (
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F0F2F4]">
          {title && <h3 className="text-lg font-bold text-[#1A1F26]">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  )
}

// Modal Dialog Component
export const Modal = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-[#E1E6EA]">
          <h3 className="text-xl font-bold text-[#1A1F26]">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 text-[#5C6772] hover:text-[#1A1F26] hover:bg-[#F7F9FA] rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-3 p-6 border-t border-[#E1E6EA] bg-[#F7F9FA] rounded-b-2xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

// Notification Toast Component
export const Toast = ({ message, type = 'info', onClose }) => {
  const typeStyles = {
    info: 'bg-[#1565C0] text-white',
    success: 'bg-[#2E7D32] text-white',
    warning: 'bg-[#F9A825] text-white',
    error: 'bg-[#C62828] text-white',
  }

  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle,
  }

  const Icon = icons[type]

  return (
    <div className={clsx(
      'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-xl transition-all duration-300',
      typeStyles[type]
    )}>
      <Icon size={20} />
      <span className="text-sm font-medium">{message}</span>
      {onClose && (
        <button onClick={onClose} className="p-1 hover:opacity-80 rounded-lg">
          <X size={16} />
        </button>
      )}
    </div>
  )
}

// Input Field Component
export const Input = ({ label, error, helperText, className, ...props }) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-sm font-semibold text-[#1A1F26]">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-4 py-3 rounded-xl border border-[#E1E6EA] text-[#1A1F26] bg-white transition-all duration-200 focus:outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 disabled:bg-[#F5F5F5] disabled:cursor-not-allowed',
          error && 'border-[#C62828] focus:border-[#C62828] focus:ring-[#C62828]/20',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-[#C62828] font-medium">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#5C6772]">{helperText}</p>}
    </div>
  )
}

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'md', text }) => {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 36,
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 gap-3">
      <RefreshCw size={sizes[size]} className="animate-spin text-[#1565C0]" />
      {text && <p className="text-sm font-medium text-[#5C6772]">{text}</p>}
    </div>
  )
}

// Empty State Component
export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-2xl border border-dashed border-[#E1E6EA]">
      {Icon && (
        <div className="w-16 h-16 bg-[#F7F9FA] rounded-2xl flex items-center justify-center text-[#5C6772] mb-4">
          <Icon size={32} />
        </div>
      )}
      <h4 className="text-lg font-bold text-[#1A1F26] mb-1">{title}</h4>
      {description && <p className="text-sm text-[#5C6772] max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  )
}

// Re-export VideoCallFeed
export { default as VideoCallFeed } from './VideoCallFeed'

