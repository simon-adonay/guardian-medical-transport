import { useState } from 'react';
import {
  Building2, Bell, Shield, Users, CreditCard, Truck, Globe, ChevronRight,
  Check, Phone, Mail, MapPin, Save
} from 'lucide-react';

const sections = [
  { id: 'company', label: 'Company Profile', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'compliance', label: 'Compliance & Documents', icon: Shield },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'billing', label: 'Billing Settings', icon: CreditCard },
  { id: 'vehicles', label: 'Vehicle Defaults', icon: Truck },
  { id: 'integrations', label: 'Integrations', icon: Globe },
];

function CompanySettings() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-xs text-gray-500 mb-1 block">Company Name</label>
          <input className="input" defaultValue="Guardian Medical Transport, LLC" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Phone</label>
          <input className="input" defaultValue="(555) 800-1234" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Email</label>
          <input className="input" defaultValue="dispatch@guardian.com" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">FEIN / Tax ID</label>
          <input className="input" defaultValue="12-3456789" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">NPI Number</label>
          <input className="input" defaultValue="1234567890" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Medicaid Provider #</label>
          <input className="input" defaultValue="FL-MED-445566" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">State of Operation</label>
          <select className="input"><option>Florida</option><option>Georgia</option><option>Texas</option></select>
        </div>
        <div className="col-span-2">
          <label className="text-xs text-gray-500 mb-1 block">Business Address</label>
          <input className="input" defaultValue="1234 Medical Blvd, Suite 200, Miami, FL 33101" />
        </div>
        <div className="col-span-2">
          <label className="text-xs text-gray-500 mb-1 block">Service Area Description</label>
          <textarea className="input" rows={2} defaultValue="Miami-Dade, Broward, and Monroe counties" />
        </div>
      </div>
      <div className="pt-2">
        <button className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Changes</button>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    tripAssigned: true, tripCompleted: true, tripCancelled: true, noShow: true,
    driverLatePickup: true, vehicleServiceDue: true, invoiceOverdue: true, newLoads: true,
    smsAlerts: true, emailAlerts: true, pushNotifs: false,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const items = [
    { key: 'tripAssigned', label: 'Trip Assigned to Driver', desc: 'When a trip is assigned' },
    { key: 'tripCompleted', label: 'Trip Completed', desc: 'When a driver completes a trip' },
    { key: 'tripCancelled', label: 'Trip Cancelled', desc: 'When a trip is cancelled by patient or broker' },
    { key: 'noShow', label: 'Patient No-Show', desc: 'When a patient is marked as no-show' },
    { key: 'driverLatePickup', label: 'Driver Late for Pickup', desc: 'When driver is >10 min late' },
    { key: 'vehicleServiceDue', label: 'Vehicle Service Due', desc: 'When a vehicle needs service within 30 days' },
    { key: 'invoiceOverdue', label: 'Invoice Overdue', desc: 'When an invoice passes due date' },
    { key: 'newLoads', label: 'New Loads Available', desc: 'When brokers post new loads' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { key: 'smsAlerts', label: 'SMS Alerts', icon: Phone },
          { key: 'emailAlerts', label: 'Email Alerts', icon: Mail },
          { key: 'pushNotifs', label: 'Push Notifications', icon: Bell },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => toggle(key as any)}
            className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
              settings[key as keyof typeof settings]
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-500'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{label}</span>
            {settings[key as keyof typeof settings] && <Check className="w-4 h-4 ml-auto" />}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {items.map(item => (
          <div key={item.key} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50">
            <div>
              <p className="text-sm font-medium text-gray-900">{item.label}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
            <button
              onClick={() => toggle(item.key as any)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                settings[item.key as keyof typeof settings] ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                settings[item.key as keyof typeof settings] ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        ))}
      </div>
      <button className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Preferences</button>
    </div>
  );
}

function UserManagement() {
  const users = [
    { name: 'Admin User', email: 'admin@guardian.com', role: 'Super Admin', active: true },
    { name: 'Maria Dispatcher', email: 'maria.d@guardian.com', role: 'Dispatcher', active: true },
    { name: 'John Manager', email: 'john.m@guardian.com', role: 'Operations Manager', active: true },
    { name: 'Sarah Billing', email: 'sarah.b@guardian.com', role: 'Billing Specialist', active: false },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button className="btn-primary gap-2"><Users className="w-4 h-4" /> Invite User</button>
      </div>
      <div className="space-y-2">
        {users.map(u => (
          <div key={u.email} className="flex items-center justify-between p-4 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-700 flex items-center justify-center text-white text-sm font-bold">
                {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{u.name}</p>
                <p className="text-xs text-gray-500">{u.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge bg-purple-100 text-purple-700">{u.role}</span>
              <span className={`badge ${u.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {u.active ? 'Active' : 'Inactive'}
              </span>
              <button className="text-xs text-blue-600 hover:underline">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IntegrationsSettings() {
  const integrations = [
    { name: 'MTM Provider Portal', desc: 'Medical Transportation Management', status: 'connected', color: 'bg-blue-100 text-blue-700' },
    { name: 'ModivCare Network', desc: 'ModivCare provider integration', status: 'connected', color: 'bg-teal-100 text-teal-700' },
    { name: 'Veyo Connect', desc: 'Veyo transportation network', status: 'connected', color: 'bg-purple-100 text-purple-700' },
    { name: 'LogistiCare Portal', desc: 'LogistiCare provider portal', status: 'connected', color: 'bg-orange-100 text-orange-700' },
    { name: 'Stripe Payments', desc: 'Payment processing', status: 'connected', color: 'bg-green-100 text-green-700' },
    { name: 'QuickBooks', desc: 'Accounting integration', status: 'not_connected', color: 'bg-gray-100 text-gray-600' },
    { name: 'Google Maps API', desc: 'Mapping & routing', status: 'connected', color: 'bg-red-100 text-red-700' },
    { name: 'Twilio SMS', desc: 'SMS notifications', status: 'connected', color: 'bg-pink-100 text-pink-700' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {integrations.map(intg => (
        <div key={intg.name} className="flex items-center justify-between p-4 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${intg.color} flex items-center justify-center font-bold text-sm`}>
              {intg.name[0]}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{intg.name}</p>
              <p className="text-xs text-gray-500">{intg.desc}</p>
            </div>
          </div>
          <div className="shrink-0">
            {intg.status === 'connected'
              ? <span className="badge bg-green-100 text-green-700 flex items-center gap-1"><Check className="w-3 h-3" /> Connected</span>
              : <button className="btn-secondary text-xs py-1 px-2">Connect</button>
            }
          </div>
        </div>
      ))}
    </div>
  );
}

const sectionContent: Record<string, React.ReactNode> = {
  company: <CompanySettings />,
  notifications: <NotificationSettings />,
  users: <UserManagement />,
  integrations: <IntegrationsSettings />,
  compliance: (
    <div className="space-y-3">
      {[
        { label: 'NEMT Provider License', exp: '2027-03-31', status: 'valid' },
        { label: 'Commercial Auto Insurance', exp: '2026-12-31', status: 'valid' },
        { label: 'General Liability Insurance', exp: '2026-12-31', status: 'valid' },
        { label: 'Medicaid Provider Agreement', exp: '2027-01-15', status: 'valid' },
        { label: 'Background Check Policy', exp: '2026-08-01', status: 'expiring' },
        { label: 'HIPAA Compliance Certificate', exp: '2026-06-30', status: 'expiring' },
      ].map(doc => (
        <div key={doc.label} className="flex items-center justify-between p-3 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <Shield className={`w-5 h-5 ${doc.status === 'valid' ? 'text-green-500' : 'text-orange-500'}`} />
            <div>
              <p className="text-sm font-medium">{doc.label}</p>
              <p className="text-xs text-gray-400">Expires: {doc.exp}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`badge ${doc.status === 'valid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
              {doc.status === 'valid' ? 'Valid' : 'Expiring Soon'}
            </span>
            <button className="text-xs text-blue-600 hover:underline">Update</button>
          </div>
        </div>
      ))}
    </div>
  ),
  billing: (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-xs text-gray-500 mb-1 block">Default Payment Terms</label>
          <select className="input">
            <option>Net 30</option><option>Net 15</option><option>Net 45</option><option>Due on Receipt</option>
          </select>
        </div>
        <div><label className="text-xs text-gray-500 mb-1 block">Default Base Rate</label><input className="input" defaultValue="$28.00" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Wheelchair Rate</label><input className="input" defaultValue="$35.00" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Stretcher Rate</label><input className="input" defaultValue="$55.00" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Bariatric Surcharge</label><input className="input" defaultValue="$20.00" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Mileage Rate (per mile)</label><input className="input" defaultValue="$2.75" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Wait Time Rate (per hr)</label><input className="input" defaultValue="$25.00" /></div>
        <div className="col-span-2"><label className="text-xs text-gray-500 mb-1 block">Invoice Prefix</label><input className="input" defaultValue="GMT" /></div>
      </div>
      <button className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Settings</button>
    </div>
  ),
  vehicles: (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div><label className="text-xs text-gray-500 mb-1 block">Service Interval (miles)</label><input className="input" defaultValue="5000" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Service Alert Lead (days)</label><input className="input" defaultValue="30" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Inspection Alert Lead (days)</label><input className="input" defaultValue="60" /></div>
        <div><label className="text-xs text-gray-500 mb-1 block">Insurance Alert Lead (days)</label><input className="input" defaultValue="30" /></div>
      </div>
      <button className="btn-primary gap-2"><Save className="w-4 h-4" /> Save Settings</button>
    </div>
  ),
};

export default function Settings() {
  const [activeSection, setActiveSection] = useState('company');

  return (
    <div className="flex gap-6 flex-col lg:flex-row">
      {/* Sidebar nav */}
      <div className="lg:w-56 shrink-0">
        <div className="card overflow-hidden">
          {sections.map(section => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium border-b border-gray-50 last:border-0 transition-colors ${
                  activeSection === section.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {section.label}
                </span>
                <ChevronRight className="w-4 h-4 opacity-40" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">
            {sections.find(s => s.id === activeSection)?.label}
          </h2>
          {sectionContent[activeSection] ?? (
            <p className="text-gray-400">Settings for this section coming soon.</p>
          )}
        </div>
      </div>
    </div>
  );
}
