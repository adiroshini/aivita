'use client';
import { useState } from 'react';
import { User, Phone, Mail, Calendar, Droplets, Heart, Edit3, Save, Plus, X } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import { BLOOD_GROUPS, cn } from '@/lib/utils';

export default function ProfilePage() {
  const { user, updateUser } = useAppStore();
  const { success } = useToast();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name ?? '',
    age: user?.age?.toString() ?? '',
    gender: user?.gender ?? 'Male',
    bloodGroup: user?.bloodGroup ?? 'B+',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
    conditions: user?.conditions?.join(', ') ?? '',
    allergies: user?.allergies?.join(', ') ?? '',
  });

  const handleSave = () => {
    updateUser({
      name: form.name,
      age: parseInt(form.age) || 0,
      gender: form.gender,
      bloodGroup: form.bloodGroup,
      phone: form.phone,
      email: form.email,
      conditions: form.conditions.split(',').map((s) => s.trim()).filter(Boolean),
      allergies: form.allergies.split(',').map((s) => s.trim()).filter(Boolean),
    });
    success('Profile updated', 'Your health profile has been saved');
    setEditing(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6 page-enter max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">My Profile</h1>
            <p className="text-gray-500 text-sm mt-0.5">Your health identity</p>
          </div>
          <Button
            variant={editing ? 'primary' : 'secondary'}
            size="md"
            icon={editing ? <Save size={18} /> : <Edit3 size={18} />}
            onClick={editing ? handleSave : () => setEditing(true)}
          >
            {editing ? 'Save' : 'Edit'}
          </Button>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-4xl font-black shadow-xl">
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            {editing && (
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-md">
                <Edit3 size={14} />
              </button>
            )}
          </div>
          {!editing && (
            <div className="text-center">
              <h2 className="text-xl font-black text-gray-800">{user?.name}</h2>
              <p className="text-gray-500 text-sm">{user?.email}</p>
            </div>
          )}
        </div>

        {/* Personal Info */}
        <Card padding="md">
          <p className="font-bold text-gray-800 mb-4">Personal Information</p>
          {editing ? (
            <div className="space-y-4">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} icon={<User size={16} />} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} icon={<Calendar size={16} />} />
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gender</label>
                  <div className="flex gap-2">
                    {['Male', 'Female', 'Other'].map((g) => (
                      <button key={g} onClick={() => setForm({ ...form, gender: g })}
                        className={cn('flex-1 py-3 rounded-xl border-2 text-xs font-semibold transition-all', form.gender === g ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600')}>
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <Input label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} icon={<Phone size={16} />} />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} icon={<Mail size={16} />} />
            </div>
          ) : (
            <div className="space-y-3">
              {[
                { icon: User, label: 'Name', value: user?.name },
                { icon: Calendar, label: 'Age', value: `${user?.age} years` },
                { icon: User, label: 'Gender', value: user?.gender },
                { icon: Phone, label: 'Phone', value: user?.phone },
                { icon: Mail, label: 'Email', value: user?.email },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <item.icon size={15} className="text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{item.label}</p>
                    <p className="font-semibold text-gray-800 text-sm">{item.value || '—'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Medical Info */}
        <Card padding="md">
          <p className="font-bold text-gray-800 mb-4">Medical Information</p>
          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Blood Group</label>
                <div className="grid grid-cols-4 gap-2">
                  {BLOOD_GROUPS.map((bg) => (
                    <button key={bg} onClick={() => setForm({ ...form, bloodGroup: bg })}
                      className={cn('py-2.5 rounded-xl border-2 text-sm font-bold transition-all', form.bloodGroup === bg ? 'border-red-400 bg-red-50 text-red-600' : 'border-gray-200 text-gray-600')}>
                      {bg}
                    </button>
                  ))}
                </div>
              </div>
              <Input label="Medical Conditions" placeholder="e.g. Diabetes, Hypertension" value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} hint="Separate with commas" />
              <Input label="Allergies" placeholder="e.g. Penicillin, Peanuts" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} hint="Separate with commas" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                  <Droplets size={22} className="text-red-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Blood Group</p>
                  <p className="text-2xl font-black text-red-600">{user?.bloodGroup}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Medical Conditions</p>
                <div className="flex flex-wrap gap-2">
                  {user?.conditions && user.conditions.length > 0 ? (
                    user.conditions.map((c) => (
                      <Badge key={c} variant="warning" size="md">{c}</Badge>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">None listed</p>
                  )}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Allergies</p>
                <div className="flex flex-wrap gap-2">
                  {user?.allergies && user.allergies.length > 0 ? (
                    user.allergies.map((a) => (
                      <Badge key={a} variant="danger" size="md">{a}</Badge>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">None listed</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>

        {editing && (
          <div className="flex gap-3">
            <Button variant="ghost" size="lg" fullWidth onClick={() => setEditing(false)}>Cancel</Button>
            <Button variant="primary" size="lg" fullWidth onClick={handleSave} icon={<Save size={18} />}>Save Changes</Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
