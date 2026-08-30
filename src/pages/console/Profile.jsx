import { useState } from 'react'
import { User, Mail, Phone, Award, Calendar, Clock, TrendingUp, Edit2, Save } from 'lucide-react'
import { Button, Card, Input } from '../../components/shared'
import { useApp } from '../../context/AppContext'

export default function Profile() {
  const { user } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: user.name || 'Dr. Ananya Rathi',
    email: 'ananya.rathi@aarogyahub.in',
    phone: '+91 98765 43210',
    specialization: 'General Medicine',
    rmpId: 'RMP-MH-45678',
    registrationDate: '2024-03-15',
    license: 'Maharashtra Medical Council',
    experience: '8 years',
    qualifications: 'MBBS, MD (Internal Medicine)',
  })

  const stats = {
    totalConsults: 156,
    thisMonth: 42,
    avgRating: 4.8,
    responseTime: '8 min',
  }

  const handleSave = () => {
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1A1F26] mb-2">Doctor Profile</h1>
          <p className="text-[#5C6772]">Manage your professional credentials and preferences</p>
        </div>
        <Button 
          variant={isEditing ? 'primary' : 'outline'}
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? <><Save size={18} /> Save Changes</> : <><Edit2 size={18} /> Edit Profile</>}
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card className="bg-gradient-to-r from-[#1565C0] to-[#00897B] text-white border-none">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white/40">
            {profile.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">{profile.name}</h2>
            <p className="text-white/90 text-sm mb-2">{profile.specialization}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="px-3 py-1 bg-white/20 rounded-full font-mono font-bold border border-white/40">
                {profile.rmpId}
              </span>
              <span className="flex items-center gap-1">
                <Award size={16} />
                {profile.license}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border-[#E1E6EA]">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#E3F2FD] text-[#1565C0] rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp size={24} />
            </div>
            <p className="text-2xl font-bold text-[#1A1F26]">{stats.totalConsults}</p>
            <p className="text-xs text-[#5C6772] font-semibold">Total Consultations</p>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#E0F2F1] text-[#00897B] rounded-full flex items-center justify-center mx-auto mb-2">
              <Calendar size={24} />
            </div>
            <p className="text-2xl font-bold text-[#1A1F26]">{stats.thisMonth}</p>
            <p className="text-xs text-[#5C6772] font-semibold">This Month</p>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#FFF8E1] text-[#F9A825] rounded-full flex items-center justify-center mx-auto mb-2">
              <Award size={24} />
            </div>
            <p className="text-2xl font-bold text-[#1A1F26]">{stats.avgRating}/5</p>
            <p className="text-xs text-[#5C6772] font-semibold">Avg Rating</p>
          </div>
        </Card>

        <Card className="bg-white border-[#E1E6EA]">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#E8F5E9] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-2">
              <Clock size={24} />
            </div>
            <p className="text-2xl font-bold text-[#1A1F26]">{stats.responseTime}</p>
            <p className="text-xs text-[#5C6772] font-semibold">Avg Response Time</p>
          </div>
        </Card>
      </div>

      {/* Profile Details Form */}
      <Card className="bg-white border-[#E1E6EA] space-y-6">
        <h3 className="text-xl font-bold text-[#1A1F26]">Professional Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Full Name</label>
            <Input
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">RMP Registration ID</label>
            <Input
              value={profile.rmpId}
              disabled
              className="bg-[#F5F7FA]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Email Address</label>
            <Input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Phone Number</label>
            <Input
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Specialization</label>
            <Input
              value={profile.specialization}
              onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Experience</label>
            <Input
              value={profile.experience}
              onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Qualifications</label>
            <Input
              value={profile.qualifications}
              onChange={(e) => setProfile({ ...profile, qualifications: e.target.value })}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Licensing Authority</label>
            <Input
              value={profile.license}
              disabled
              className="bg-[#F5F7FA]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1A1F26] mb-2">Registration Date</label>
            <Input
              type="date"
              value={profile.registrationDate}
              disabled
              className="bg-[#F5F7FA]"
            />
          </div>
        </div>
      </Card>
    </div>
  )
}
