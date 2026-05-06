import { useState } from 'react';
import { Plus, Search, Phone, Mail, Star, Award, Car, Edit2, AlertTriangle } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import { mockDrivers, mockVehicles, mockTrips } from '../data/mockData';
import type { Driver } from '../types';

function DriverCard({ driver, onClick }: { driver: Driver; onClick: () => void }) {
  const initials = driver.name.split(' ').map(n => n[0]).join('');
  const vehicle = mockVehicles.find(v => v.id === driver.vehicleId);
  const today = '2026-05-06';
  const tripsToday = mockTrips.filter(t => t.driverId === driver.id && t.scheduledDate === today).length;

  const licenseExpDate = new Date(driver.licenseExpiry);
  const daysToExp = Math.ceil((licenseExpDate.getTime() - new Date(today).getTime()) / (1000 * 60 * 60 * 24));
  const licenseWarning = daysToExp <= 180;

  return (
    <div className="card p-5 hover:shadow-md cursor-pointer transition-shadow" onClick={onClick}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-lg shrink-0">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900">{driver.name}</h3>
            <StatusBadge status={driver.status} />
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-sm text-gray-600">{driver.rating}</span>
            <span className="text-gray-300 mx-1">·</span>
            <span className="text-sm text-gray-500">{driver.tripsCompleted.toLocaleString()} trips</span>
            <span className="text-gray-300 mx-1">·</span>
            <span className="text-sm text-gray-500">{driver.onTimeRate}% on-time</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-600">
            <a href={`tel:${driver.phone}`} onClick={e => e.stopPropagation()} className="flex items-center gap-1 hover:text-blue-600">
              <Phone className="w-3.5 h-3.5" /> {driver.phone}
            </a>
            <a href={`mailto:${driver.email}`} onClick={e => e.stopPropagation()} className="flex items-center gap-1 hover:text-blue-600">
              <Mail className="w-3.5 h-3.5" /> {driver.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {driver.certifications.map(c => (
              <span key={c} className="badge bg-gray-100 text-gray-600 flex items-center gap-1">
                <Award className="w-3 h-3" /> {c}
              </span>
            ))}
          </div>
        </div>

        <div className="text-right shrink-0 space-y-1">
          {vehicle && (
            <div className="flex items-center gap-1 text-xs text-gray-500 justify-end">
              <Car className="w-3.5 h-3.5" />
              <span>{vehicle.plate}</span>
            </div>
          )}
          <p className="text-xs text-gray-400">Today: {tripsToday} trips</p>
          {licenseWarning && (
            <div className="flex items-center gap-1 text-xs text-orange-600">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>License exp. soon</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DriverDetail({ driver }: { driver: Driver }) {
  const vehicle = mockVehicles.find(v => v.id === driver.vehicleId);
  const driverTrips = mockTrips.filter(t => t.driverId === driver.id);
  const completed = driverTrips.filter(t => t.status === 'completed').length;
  const cancelled = driverTrips.filter(t => t.status === 'cancelled').length;

  return (
    <div className="space-y-5">
      {/* Profile */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-2xl">
          {driver.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{driver.name}</h3>
          <StatusBadge status={driver.status} />
          <p className="text-sm text-gray-500 mt-1">Hired {driver.hireDate}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-blue-700">{driver.tripsCompleted.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Total Trips</p>
        </div>
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-green-700">{driver.onTimeRate}%</p>
          <p className="text-xs text-gray-500">On-Time</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <p className="text-2xl font-bold text-yellow-700">{driver.rating}</p>
          </div>
          <p className="text-xs text-gray-500">Rating</p>
        </div>
      </div>

      {/* Contact & License */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div><span className="text-gray-500">Phone</span><p className="font-medium mt-0.5">{driver.phone}</p></div>
        <div><span className="text-gray-500">Email</span><p className="font-medium mt-0.5 truncate">{driver.email}</p></div>
        <div><span className="text-gray-500">License #</span><p className="font-mono font-medium mt-0.5">{driver.licenseNumber}</p></div>
        <div><span className="text-gray-500">License Expiry</span><p className="font-medium mt-0.5">{driver.licenseExpiry}</p></div>
        <div className="col-span-2"><span className="text-gray-500">Address</span><p className="font-medium mt-0.5">{driver.address.street}, {driver.address.city}, {driver.address.state} {driver.address.zip}</p></div>
      </div>

      {/* Current Vehicle */}
      {vehicle && (
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Assigned Vehicle</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{vehicle.year} {vehicle.make} {vehicle.model}</p>
              <p className="text-sm text-gray-500">{vehicle.plate} · {vehicle.type.replace('_', ' ')}</p>
            </div>
            <StatusBadge status={vehicle.status} />
          </div>
        </div>
      )}

      {/* Certifications */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Certifications</p>
        <div className="flex flex-wrap gap-2">
          {driver.certifications.map(c => (
            <span key={c} className="badge bg-blue-100 text-blue-700 flex items-center gap-1">
              <Award className="w-3 h-3" /> {c}
            </span>
          ))}
        </div>
      </div>

      {/* Recent trips */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Trips</p>
        <div className="space-y-2">
          {driverTrips.slice(0, 3).map(t => (
            <div key={t.id} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{t.patientName}</p>
                <p className="text-xs text-gray-400">{t.scheduledDate} · {t.brokerName}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={t.status} />
                <span className="text-xs font-medium">${t.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
          {driverTrips.length === 0 && <p className="text-sm text-gray-400">No trips yet</p>}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button className="btn-primary flex-1">Edit Driver</button>
        <button className="btn-secondary">Message</button>
        <button className="btn-secondary">Schedule</button>
      </div>
    </div>
  );
}

export default function Drivers() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'on_trip' | 'off_duty' | 'break'>('all');
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [showNewDriver, setShowNewDriver] = useState(false);

  const filtered = mockDrivers.filter(d => {
    const matchStatus = statusFilter === 'all' || d.status === statusFilter;
    const q = search.toLowerCase();
    return matchStatus && (!q || d.name.toLowerCase().includes(q) || d.phone.includes(q) || d.email.toLowerCase().includes(q));
  });

  const statusCounts = { available: 0, on_trip: 0, break: 0, off_duty: 0 };
  mockDrivers.forEach(d => { statusCounts[d.status]++; });

  return (
    <div className="space-y-4">
      {/* Summary pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { key: 'all', label: 'Total Drivers', count: mockDrivers.length, color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { key: 'available', label: 'Available', count: statusCounts.available, color: 'bg-green-50 text-green-700 border-green-200' },
          { key: 'on_trip', label: 'On Trip', count: statusCounts.on_trip, color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { key: 'off_duty', label: 'Off Duty', count: statusCounts.off_duty, color: 'bg-gray-50 text-gray-600 border-gray-200' },
        ].map(item => (
          <button
            key={item.key}
            onClick={() => setStatusFilter(item.key as any)}
            className={`card p-3 text-left border transition-all ${statusFilter === item.key ? item.color + ' border-2' : ''}`}
          >
            <p className="text-2xl font-bold">{item.count}</p>
            <p className="text-xs text-gray-500">{item.label}</p>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text" placeholder="Search drivers…" className="input pl-9"
            value={search} onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button onClick={() => setShowNewDriver(true)} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add Driver
        </button>
      </div>

      {/* Driver cards */}
      <div className="space-y-3">
        {filtered.map(d => (
          <DriverCard key={d.id} driver={d} onClick={() => setSelectedDriver(d)} />
        ))}
        {filtered.length === 0 && (
          <div className="card p-12 text-center text-gray-400">No drivers found.</div>
        )}
      </div>

      <Modal open={!!selectedDriver} onClose={() => setSelectedDriver(null)} title="Driver Profile" size="lg">
        {selectedDriver && <DriverDetail driver={selectedDriver} />}
      </Modal>

      <Modal open={showNewDriver} onClose={() => setShowNewDriver(false)} title="Add New Driver" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs text-gray-500 mb-1 block">First Name</label><input className="input" placeholder="First" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Last Name</label><input className="input" placeholder="Last" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Phone</label><input className="input" placeholder="(555) 000-0000" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Email</label><input className="input" placeholder="driver@company.com" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">License Number</label><input className="input" placeholder="D0000000" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">License Expiry</label><input className="input" type="date" /></div>
            <div className="col-span-2"><label className="text-xs text-gray-500 mb-1 block">Address</label><input className="input" placeholder="Street, City, State, Zip" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Hire Date</label><input className="input" type="date" /></div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Assign Vehicle</label>
              <select className="input">
                <option value="">None</option>
                {mockVehicles.filter(v => v.status === 'available').map(v => (
                  <option key={v.id} value={v.id}>{v.plate} — {v.make} {v.model}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Certifications</p>
            <div className="flex flex-wrap gap-3">
              {['CPR', 'First Aid', 'PASS', 'BLS', 'Wheelchair Securement', 'Stretcher Transport', 'Defensive Driving'].map(c => (
                <label key={c} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" className="rounded" /> {c}
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1" onClick={() => setShowNewDriver(false)}>Add Driver</button>
            <button className="btn-secondary" onClick={() => setShowNewDriver(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
