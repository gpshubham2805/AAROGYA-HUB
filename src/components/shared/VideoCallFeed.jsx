import { useState, useEffect, useRef } from 'react'
import { Video, Mic, MicOff, VideoOff, PhoneOff, Signal, User, Shield, Maximize2, RefreshCw } from 'lucide-react'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function VideoCallFeed({
  remoteName = 'Dr. Ananya Rathi',
  remoteRole = 'General Medicine · RMP-MH-45678',
  remoteAvatar = null,
  localLabel = 'Self View',
  onEndCall,
  showControls = true,
  height = 'h-full',
}) {
  const { t } = useKioskTranslation()
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [hasWebcam, setHasWebcam] = useState(false)
  const [bandwidthMode, setBandwidthMode] = useState('hd')
  const [isFullscreen, setIsFullscreen] = useState(false)

  const localVideoRef = useRef(null)
  const containerRef = useRef(null)

  // Call duration counter
  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Attempt webcam initialization
  useEffect(() => {
    let stream = null
    if (!isVideoOff) {
      navigator.mediaDevices?.getUserMedia?.({ video: true, audio: true })
        .then((s) => {
          stream = s
          setHasWebcam(true)
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = s
          }
        })
        .catch(() => {
          setHasWebcam(false)
        })
    } else {
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        localVideoRef.current.srcObject.getTracks().forEach(track => track.stop())
        localVideoRef.current.srcObject = null
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [isVideoOff])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const toggleFullscreen = () => {
    if (!containerRef.current) return
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {})
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {})
    }
  }

  return (
    <div 
      ref={containerRef}
      className={`bg-slate-950 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 border-2 border-slate-800 shadow-2xl ${height} w-full`}
    >
      {/* Top Header Overlay */}
      <div className="flex items-center justify-between z-10 gap-2 flex-wrap">
        <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl flex items-center gap-3 border border-white/10 text-white">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div>
            <p className="font-bold text-xs sm:text-sm text-white">{remoteName}</p>
            <p className="text-[10px] sm:text-xs text-blue-300">{remoteRole}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-black/70 text-white font-mono px-3 py-1.5 rounded-lg text-xs sm:text-sm border border-white/10">
            {formatTime(callDuration)}
          </span>
          
          <button 
            onClick={() => setBandwidthMode(prev => prev === 'hd' ? 'audio' : 'hd')}
            className="bg-black/70 text-emerald-400 hover:bg-black/90 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-white/10 transition-colors"
            title={t('video.networkQuality')}
          >
            <Signal size={14} />
            <span className="hidden sm:inline">{bandwidthMode === 'hd' ? t('video.hd') : t('video.audioOnly')}</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="bg-black/70 text-white p-2 rounded-lg hover:bg-black/90 border border-white/10 transition-colors"
            title={t('video.fullscreen')}
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      {/* Main Stream Area (Remote Feed simulation / Video) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white/80">
        {/* Animated background gradient mesh simulating live video stream */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-950 opacity-90" />
        
        {/* Simulated Video Stream Graphics */}
        <div className="relative z-0 flex flex-col items-center text-center p-4">
          <div className="relative mb-4">
            <div className="w-28 h-28 sm:w-36 sm:h-36 bg-gradient-to-tr from-blue-600/30 to-teal-500/20 rounded-full flex items-center justify-center border-2 border-blue-400/40 shadow-inner">
              <User size={64} className="text-blue-200 drop-shadow-md" />
            </div>
            {!isMuted && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/80 px-2 py-0.5 rounded-full border border-emerald-500/50">
                <div className="w-1.5 h-3 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-4 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>

          <p className="text-base sm:text-lg font-semibold text-white tracking-wide">{remoteName}</p>
          <p className="text-xs text-blue-200/70 mt-1 flex items-center gap-1.5">
            <Shield size={12} className="text-emerald-400" />
            {t('video.encrypted')}
          </p>

          {/* Simulated Audio Wave Visualizer */}
          <div className="flex items-center gap-1 mt-4">
            {[40, 70, 30, 90, 60, 80, 50, 100, 45, 65, 85, 35, 75].map((height, i) => (
              <div 
                key={i} 
                className="w-1 bg-blue-500/60 rounded-full transition-all duration-300 animate-pulse" 
                style={{ 
                  height: `${Math.max(8, height * (isMuted ? 0.1 : 0.4))}px`,
                  animationDelay: `${i * 80}ms`
                }} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Self View Camera (Bottom Right) */}
      <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-6 w-36 h-28 sm:w-48 sm:h-36 bg-slate-900 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl z-10 flex items-center justify-center">
        {isVideoOff ? (
          <div className="flex flex-col items-center justify-center text-red-400 gap-1">
            <VideoOff size={24} />
            <span className="text-[10px] text-white/60">{t('video.cameraOff')}</span>
          </div>
        ) : hasWebcam ? (
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover transform -scale-x-100"
          />
        ) : (
          <div className="text-center p-2">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-1">
              <User size={20} className="text-blue-300" />
            </div>
            <span className="text-[10px] text-white/70 font-medium block">{localLabel}</span>
            <span className="text-[9px] text-emerald-400 block">{t('video.simulated')}</span>
          </div>
        )}

        <div className="absolute bottom-1 left-2 text-[9px] font-mono text-white/80 bg-black/60 px-1.5 py-0.5 rounded">
          {localLabel}
        </div>
      </div>

      {/* Call Controls Toolbar (Bottom Center) */}
      {showControls && (
        <div className="flex items-center justify-center gap-3 sm:gap-4 z-10 bg-black/70 backdrop-blur-md py-2.5 px-4 sm:px-6 rounded-2xl border border-white/10 w-max mx-auto shadow-2xl">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-3 sm:p-4 rounded-full transition-all ${
              isMuted ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
            title={isMuted ? t('video.unmute') : t('video.mute')}
          >
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          <button
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`p-3 sm:p-4 rounded-full transition-all ${
              isVideoOff ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
            title={isVideoOff ? t('video.cameraOn') : t('video.cameraOffAction')}
          >
            {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
          </button>

          {onEndCall && (
            <button
              onClick={onEndCall}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 sm:px-6 sm:py-4 rounded-full font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg text-sm sm:text-base"
            >
              <PhoneOff size={20} />
              <span>{t('video.endCall')}</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
