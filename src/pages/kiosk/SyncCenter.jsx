import { useState } from 'react'
import { RefreshCw, Database, CheckCircle, Clock, AlertTriangle, Cloud, HardDrive } from 'lucide-react'
import { Button, Card, StatusPill } from '../../components/shared'
import { useApp } from '../../context/AppContext'
import { mockSyncQueue } from '../../data/mockData'
import { useKioskTranslation } from '../../i18n/kioskTranslations'

export default function SyncCenter() {
  const { isOnline, isSyncing, pendingSyncCount, triggerSync } = useApp()
  const { t } = useKioskTranslation()
  const [syncItems, setSyncItems] = useState(mockSyncQueue)

  const handleManualSync = () => {
    triggerSync()
    setTimeout(() => {
      setSyncItems(prev => prev.map(item => ({ ...item, status: 'synced' })))
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1A1F26]">{t('sync.title')}</h1>
          <p className="text-[#5C6772]">{t('sync.description')}</p>
        </div>
        <StatusPill 
          status={isOnline ? 'online' : 'offline'} 
          text={isOnline ? t('sync.connected') : t('sync.offline')} 
        />
      </div>

      {/* Connection & Queue Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E3F2FD] text-[#1565C0] rounded-xl">
              <HardDrive size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">{t('sync.localStore')}</p>
              <p className="text-xl font-bold text-[#1A1F26]">{t('sync.records', { count: 5 })}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#FFF8E1] text-[#F9A825] rounded-xl">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">{t('sync.pending')}</p>
              <p className="text-xl font-bold text-[#F9A825]">{t('sync.items', { count: pendingSyncCount })}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
              <Cloud size={24} />
            </div>
            <div>
              <p className="text-xs text-[#5C6772] font-semibold">{t('sync.lastSync')}</p>
              <p className="text-xl font-bold text-[#2E7D32]">{t('sync.minutesAgo', { count: 2 })}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Manual Sync Trigger Card */}
      <Card className="bg-[#E3F2FD] border-[#90CAF9]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Database className="text-[#1565C0]" size={32} />
            <div>
              <h3 className="font-bold text-lg text-[#1A1F26]">{t('sync.daemon')}</h3>
              <p className="text-xs text-[#5C6772]">{t('sync.daemonDescription')}</p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={handleManualSync}
            disabled={isSyncing}
            className="px-8"
          >
            <RefreshCw size={20} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing ? t('sync.synchronizing') : t('sync.force')}
          </Button>
        </div>
      </Card>

      {/* Sync Item Records Queue Table */}
      <Card className="bg-white border-[#E1E6EA] space-y-4">
        <h3 className="font-bold text-lg text-[#1A1F26]">{t('sync.recordsTitle')}</h3>

        <div className="divide-y divide-[#E1E6EA]">
          {syncItems.map(item => (
            <div key={item.id} className="py-4 flex items-center justify-between hover:bg-[#F5F7FA] px-2 rounded-xl transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${
                  item.status === 'synced' ? 'bg-[#E8F5E9] text-[#2E7D32]' :
                  item.status === 'pending' ? 'bg-[#FFF8E1] text-[#F9A825]' :
                  'bg-[#FFEBEE] text-[#C62828]'
                }`}>
                  {item.status === 'synced' && <CheckCircle size={20} />}
                  {item.status === 'pending' && <Clock size={20} />}
                  {item.status === 'failed' && <AlertTriangle size={20} />}
                </div>

                <div>
                  <h4 className="font-bold text-[#1A1F26] capitalize">{t('sync.record', { type: item.type })}</h4>
                  <p className="text-xs text-[#5C6772]">{t('sync.loggedAt', { patient: item.patientName, timestamp: item.timestamp })}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusPill 
                  status={item.status === 'synced' ? 'completed' : item.status === 'pending' ? 'syncing' : 'urgent'}
                  text={item.status === 'synced' ? t('sync.synced') : item.status === 'pending' ? t('sync.pendingStatus') : t('sync.failed')}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
