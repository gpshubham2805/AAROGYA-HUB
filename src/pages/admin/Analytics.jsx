import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Clock, Activity, Download, Calendar } from 'lucide-react'
import { Button, Card } from '../../components/shared'
import { mockAnalytics } from '../../data/mockData'

const REPORT_START_DATE = '2026-08-18'
const REPORT_END_DATE = '2026-08-24'

const csvValue = (value) => `"${String(value).replaceAll('"', '""')}"`

export default function Analytics() {
  const [isDateRangeOpen, setIsDateRangeOpen] = useState(false)
  const [startDate, setStartDate] = useState(REPORT_START_DATE)
  const [endDate, setEndDate] = useState(REPORT_END_DATE)
  const [appliedStartDate, setAppliedStartDate] = useState(REPORT_START_DATE)
  const [appliedEndDate, setAppliedEndDate] = useState(REPORT_END_DATE)
  const [dateRangeError, setDateRangeError] = useState('')

  const trendData = mockAnalytics.weeklyTrend.map((entry, index) => {
    const date = new Date(Date.UTC(2026, 7, 18 + index))
    return { ...entry, date: date.toISOString().slice(0, 10) }
  })
  const weeklyData = trendData.filter(
    (entry) => entry.date >= appliedStartDate && entry.date <= appliedEndDate,
  )
  const villageData = mockAnalytics.topVillages

  const applyDateRange = () => {
    if (!startDate || !endDate || startDate > endDate) {
      setDateRangeError('Choose a valid start and end date.')
      return
    }

    setDateRangeError('')
    setAppliedStartDate(startDate)
    setAppliedEndDate(endDate)
    setIsDateRangeOpen(false)
  }

  const resetDateRange = () => {
    setStartDate(REPORT_START_DATE)
    setEndDate(REPORT_END_DATE)
    setAppliedStartDate(REPORT_START_DATE)
    setAppliedEndDate(REPORT_END_DATE)
    setDateRangeError('')
    setIsDateRangeOpen(false)
  }

  const exportReport = () => {
    const rows = [
      ['AAROGYA-HUB Health Analytics Report'],
      ['Date range', `${appliedStartDate} to ${appliedEndDate}`],
      [],
      ['Metric', 'Value'],
      ['Total consultations', mockAnalytics.totalConsults],
      ['Today consultations', mockAnalytics.todayConsults],
      ['Average wait time', mockAnalytics.avgWaitTime],
      ['Active kiosks', `${mockAnalytics.activeKiosks}/${mockAnalytics.totalKiosks}`],
      ['Sync failures', mockAnalytics.syncFailures],
      [],
      ['Consultation trend'],
      ['Date', 'Day', 'Consultations'],
      ...weeklyData.map((entry) => [entry.date, entry.day, entry.consults]),
      [],
      ['Top villages'],
      ['Village', 'Consultations'],
      ...villageData.map((entry) => [entry.name, entry.consults]),
    ]

    const csv = rows.map((row) => row.map(csvValue).join(',')).join('\\r\\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aarogya-hub-report-${appliedStartDate}-to-${appliedEndDate}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  // Additional mock data for more detailed analytics
  const hourlyDistribution = [
    { hour: '9-10 AM', consults: 8 },
    { hour: '10-11 AM', consults: 12 },
    { hour: '11-12 PM', consults: 15 },
    { hour: '12-1 PM', consults: 6 },
    { hour: '1-2 PM', consults: 4 },
    { hour: '2-3 PM', consults: 9 },
    { hour: '3-4 PM', consults: 11 },
    { hour: '4-5 PM', consults: 7 },
  ]

  const diagnosisBreakdown = [
    { name: 'Hypertension', value: 35, color: '#1565C0' },
    { name: 'Diabetes', value: 28, color: '#00897B' },
    { name: 'Respiratory', value: 22, color: '#F9A825' },
    { name: 'Cardiac', value: 15, color: '#C62828' },
  ]

  const ageGroups = [
    { group: '0-18', count: 12 },
    { group: '19-35', count: 28 },
    { group: '36-50', count: 45 },
    { group: '51-65', count: 52 },
    { group: '65+', count: 19 },
  ]

  const genderData = [
    { name: 'Male', value: 58, color: '#1565C0' },
    { name: 'Female', value: 42, color: '#F9A825' },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">District Analytics & Insights</h1>
          <p className="text-[#5C6772]">Comprehensive teleconsultation metrics and trends</p>
        </div>
        <div className="flex gap-3 relative">
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setIsDateRangeOpen((isOpen) => !isOpen)}
              aria-expanded={isDateRangeOpen}
              aria-haspopup="dialog"
            >
              <Calendar size={18} />
              Date Range
            </Button>
            {isDateRangeOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-80 rounded-xl border border-[#E1E6EA] bg-white p-4 shadow-lg" role="dialog" aria-label="Choose date range">
                <p className="mb-3 text-sm font-semibold text-[#1A1F26]">Choose report dates</p>
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-[#5C6772]">
                    Start date
                    <input
                      type="date"
                      value={startDate}
                      onChange={(event) => setStartDate(event.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5DC] px-2 py-2 text-sm text-[#1A1F26]"
                    />
                  </label>
                  <label className="text-xs font-medium text-[#5C6772]">
                    End date
                    <input
                      type="date"
                      value={endDate}
                      onChange={(event) => setEndDate(event.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5DC] px-2 py-2 text-sm text-[#1A1F26]"
                    />
                  </label>
                </div>
                {dateRangeError && <p className="mt-2 text-xs text-[#C62828]">{dateRangeError}</p>}
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={resetDateRange}>Reset</Button>
                  <Button variant="primary" size="sm" onClick={applyDateRange}>Apply</Button>
                </div>
              </div>
            )}
          </div>
          <Button variant="primary" onClick={exportReport}>
            <Download size={18} />
            Export Report
          </Button>
        </div>
      </div>
      <p className="text-xs text-[#5C6772]">
        Showing {weeklyData.length} trend day{weeklyData.length === 1 ? '' : 's'} from {appliedStartDate} to {appliedEndDate}.
        {weeklyData.length === 0 && ' No trend data is available for this range.'}
      </p>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-[#1565C0] to-[#0D47A1] text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Total Consultations</p>
              <p className="text-3xl font-bold">{mockAnalytics.totalConsults}</p>
              <p className="text-xs opacity-75 mt-1">+12% from last week</p>
            </div>
            <Activity size={40} className="opacity-50" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#00897B] to-[#00695C] text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Unique Patients</p>
              <p className="text-3xl font-bold">98</p>
              <p className="text-xs opacity-75 mt-1">+8% from last week</p>
            </div>
            <Users size={40} className="opacity-50" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#F9A825] to-[#F57C00] text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Avg Wait Time</p>
              <p className="text-3xl font-bold">{mockAnalytics.avgWaitTime}</p>
              <p className="text-xs opacity-75 mt-1">-3 min from last week</p>
            </div>
            <Clock size={40} className="opacity-50" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Completion Rate</p>
              <p className="text-3xl font-bold">94%</p>
              <p className="text-xs opacity-75 mt-1">+2% from last week</p>
            </div>
            <TrendingUp size={40} className="opacity-50" />
          </div>
        </Card>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#1A1F26]">7-Day Consultation Trend</h3>
            <span className="text-xs text-[#5C6772] bg-[#F5F7FA] px-3 py-1 rounded-full">Last 7 Days</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis dataKey="day" stroke="#5C6772" style={{ fontSize: 12 }} />
              <YAxis stroke="#5C6772" style={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="consults" 
                stroke="#1565C0" 
                strokeWidth={3}
                dot={{ fill: '#1565C0', r: 5 }}
                activeDot={{ r: 7 }}
                name="Consultations"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Hourly Distribution */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#1A1F26]">Peak Hours Analysis</h3>
            <span className="text-xs text-[#5C6772] bg-[#F5F7FA] px-3 py-1 rounded-full">Today</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={hourlyDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis dataKey="hour" stroke="#5C6772" style={{ fontSize: 11 }} angle={-15} textAnchor="end" />
              <YAxis stroke="#5C6772" style={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="consults" fill="#00897B" radius={[8, 8, 0, 0]} name="Consults" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Villages */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Top Villages by Volume</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={villageData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis type="number" stroke="#5C6772" style={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" stroke="#5C6772" style={{ fontSize: 12 }} width={80} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="consults" fill="#F9A825" radius={[0, 8, 8, 0]} name="Consultations" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Age Distribution */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Patient Age Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ageGroups}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E6EA" />
              <XAxis dataKey="group" stroke="#5C6772" style={{ fontSize: 12 }} />
              <YAxis stroke="#5C6772" style={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1F26', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="count" fill="#1565C0" radius={[8, 8, 0, 0]} name="Patients" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Pie Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Diagnosis Breakdown */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Top Diagnosis Categories</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={diagnosisBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {diagnosisBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Gender Distribution */}
        <Card className="bg-white border-[#E1E6EA] space-y-4">
          <h3 className="text-lg font-bold text-[#1A1F26]">Patient Gender Split</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
