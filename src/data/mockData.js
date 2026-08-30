// Mock data for AAROGYA-HUB frontend development
// Simulates backend API responses for all three interfaces

export const mockPatients = [
  {
    id: 'P001',
    name: 'Ramesh Kumar',
    age: 55,
    gender: 'Male',
    phone: '9876543210',
    village: 'Chandpur',
    aadhaarLast4: '4523',
    registeredDate: '2026-07-15',
    allergies: ['Penicillin'],
    bloodGroup: 'B+',
    visits: [
      { date: '2026-07-15', doctor: 'Dr. Rathi', diagnosis: 'Hypertension', status: 'completed' },
      { date: '2026-08-01', doctor: 'Dr. Sharma', diagnosis: 'Follow-up', status: 'completed' },
    ],
  },
  {
    id: 'P002',
    name: 'Sunita Devi',
    age: 42,
    gender: 'Female',
    phone: '9876543211',
    village: 'Rampur',
    aadhaarLast4: '7891',
    registeredDate: '2026-08-10',
    allergies: [],
    bloodGroup: 'O+',
    visits: [
      { date: '2026-08-10', doctor: 'Dr. Rathi', diagnosis: 'Diabetes screening', status: 'completed' },
    ],
  },
  {
    id: 'P003',
    name: 'Mohan Lal',
    age: 68,
    gender: 'Male',
    phone: '9876543212',
    village: 'Chandpur',
    aadhaarLast4: '3456',
    registeredDate: '2026-06-20',
    allergies: ['Aspirin', 'Sulfa drugs'],
    bloodGroup: 'A+',
    visits: [],
  },
  {
    id: 'P004',
    name: 'Priya Sharma',
    age: 29,
    gender: 'Female',
    phone: '9876543213',
    village: 'Nayagaon',
    aadhaarLast4: '6789',
    registeredDate: '2026-08-20',
    allergies: [],
    bloodGroup: 'AB+',
    visits: [],
  },
  {
    id: 'P005',
    name: 'Babu Singh',
    age: 73,
    gender: 'Male',
    phone: '9876543214',
    village: 'Chandpur',
    aadhaarLast4: '1234',
    registeredDate: '2026-08-22',
    allergies: ['Ibuprofen'],
    bloodGroup: 'O-',
    visits: [],
  },
]

export const mockQueue = [
  { id: 'Q001', patientId: 'P001', patientName: 'Ramesh Kumar', token: 1, waitTime: '12 min', status: 'in-consultation', urgency: 'normal', vitalsComplete: true },
  { id: 'Q002', patientId: 'P002', patientName: 'Sunita Devi', token: 2, waitTime: '25 min', status: 'vitals-done', urgency: 'attention', vitalsComplete: true },
  { id: 'Q003', patientId: 'P003', patientName: 'Mohan Lal', token: 3, waitTime: '8 min', status: 'waiting', urgency: 'urgent', vitalsComplete: false },
  { id: 'Q004', patientId: 'P004', patientName: 'Priya Sharma', token: 4, waitTime: '3 min', status: 'registered', urgency: 'normal', vitalsComplete: false },
  { id: 'Q005', patientId: 'P005', patientName: 'Babu Singh', token: 5, waitTime: '1 min', status: 'registered', urgency: 'normal', vitalsComplete: false },
]

export const mockVitals = {
  P001: {
    bp: { systolic: 142, diastolic: 88, status: 'attention', timestamp: '2026-08-24T09:30:00' },
    spo2: { value: 97, status: 'normal', timestamp: '2026-08-24T09:31:00' },
    ecg: { status: 'normal', heartRate: 78, rhythm: 'Sinus', timestamp: '2026-08-24T09:32:00' },
    spirometry: { fev1: 2.8, fvc: 3.5, ratio: 80, status: 'normal', timestamp: '2026-08-24T09:33:00' },
  },
  P002: {
    bp: { systolic: 118, diastolic: 76, status: 'normal', timestamp: '2026-08-24T09:45:00' },
    spo2: { value: 98, status: 'normal', timestamp: '2026-08-24T09:46:00' },
    ecg: { status: 'attention', heartRate: 102, rhythm: 'Tachycardia', timestamp: '2026-08-24T09:47:00' },
    spirometry: null,
  },
}

export const mockDoctors = [
  { id: 'D001', name: 'Dr. Ananya Rathi', specialization: 'General Medicine', rmpId: 'RMP-MH-45678', status: 'online', consultsDone: 12, avgWait: '8 min', avatar: null },
  { id: 'D002', name: 'Dr. Vikram Sharma', specialization: 'Cardiology', rmpId: 'RMP-DL-12345', status: 'in-consultation', consultsDone: 8, avgWait: '15 min', avatar: null },
  { id: 'D003', name: 'Dr. Priya Mehta', specialization: 'Pediatrics', rmpId: 'RMP-KA-67890', status: 'offline', consultsDone: 0, avgWait: '-', avatar: null },
]

export const mockPrescriptions = [
  {
    id: 'RX001',
    patientId: 'P001',
    patientName: 'Ramesh Kumar',
    doctorName: 'Dr. Ananya Rathi',
    doctorRmpId: 'RMP-MH-45678',
    date: '2026-08-24',
    diagnosis: 'Hypertension Stage 1',
    medicines: [
      { name: 'Amlodipine', dose: '5mg', frequency: 'Once daily', duration: '30 days', timing: 'morning' },
      { name: 'Telmisartan', dose: '40mg', frequency: 'Once daily', duration: '30 days', timing: 'morning' },
    ],
    advice: 'Reduce salt intake. Walk 30 minutes daily. Monitor BP weekly.',
    followUp: '2026-09-24',
  },
]

export const mockKiosks = [
  { id: 'K001', name: 'Chandpur PHC', village: 'Chandpur', district: 'Varanasi', status: 'online', lastSync: '2 min ago', healthWorker: 'Meera Kumari', todayConsults: 8, pendingSync: 0, lat: 25.3176, lng: 82.9739 },
  { id: 'K002', name: 'Rampur Sub-Center', village: 'Rampur', district: 'Varanasi', status: 'online', lastSync: '5 min ago', healthWorker: 'Anita Devi', todayConsults: 5, pendingSync: 1, lat: 25.3500, lng: 83.0100 },
  { id: 'K003', name: 'Nayagaon Health Post', village: 'Nayagaon', district: 'Varanasi', status: 'offline', lastSync: '2 hrs ago', healthWorker: 'Rekha Singh', todayConsults: 3, pendingSync: 4, lat: 25.2800, lng: 82.9400 },
  { id: 'K004', name: 'Sultanpur PHC', village: 'Sultanpur', district: 'Sultanpur', status: 'syncing', lastSync: '1 min ago', healthWorker: 'Kavita Yadav', todayConsults: 11, pendingSync: 2, lat: 26.2648, lng: 82.0727 },
  { id: 'K005', name: 'Jaunpur Sub-Center', village: 'Jaunpur', district: 'Jaunpur', status: 'online', lastSync: '30 sec ago', healthWorker: 'Suman Gupta', todayConsults: 6, pendingSync: 0, lat: 25.7464, lng: 82.6837 },
  { id: 'K006', name: 'Mirzapur Health Post', village: 'Mirzapur', district: 'Mirzapur', status: 'offline', lastSync: '5 hrs ago', healthWorker: 'Geeta Devi', todayConsults: 0, pendingSync: 7, lat: 25.1460, lng: 82.5690 },
]

export const mockSyncQueue = [
  { id: 'S001', type: 'vitals', patientName: 'Ramesh Kumar', timestamp: '09:30 AM', status: 'synced' },
  { id: 'S002', type: 'registration', patientName: 'Priya Sharma', timestamp: '09:45 AM', status: 'synced' },
  { id: 'S003', type: 'prescription', patientName: 'Sunita Devi', timestamp: '10:00 AM', status: 'pending' },
  { id: 'S004', type: 'vitals', patientName: 'Mohan Lal', timestamp: '10:15 AM', status: 'pending' },
  { id: 'S005', type: 'visit', patientName: 'Babu Singh', timestamp: '10:20 AM', status: 'failed' },
]

export const mockAnalytics = {
  totalConsults: 156,
  todayConsults: 34,
  avgWaitTime: '11 min',
  activeKiosks: 4,
  totalKiosks: 6,
  syncFailures: 3,
  weeklyTrend: [
    { day: 'Mon', consults: 28 },
    { day: 'Tue', consults: 35 },
    { day: 'Wed', consults: 22 },
    { day: 'Thu', consults: 31 },
    { day: 'Fri', consults: 40 },
    { day: 'Sat', consults: 18 },
    { day: 'Sun', consults: 12 },
  ],
  topVillages: [
    { name: 'Chandpur', consults: 45 },
    { name: 'Sultanpur', consults: 38 },
    { name: 'Rampur', consults: 32 },
    { name: 'Jaunpur', consults: 25 },
    { name: 'Nayagaon', consults: 16 },
  ],
}
