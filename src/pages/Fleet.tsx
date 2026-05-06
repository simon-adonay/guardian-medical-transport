import { useState } from 'react';
import { Plus, Search, Truck, AlertTriangle, CheckCircle2, Tool, Wrench } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import { mockVehicles, mockDrivers } from '../data/mockData';
import type { Vehicle } from '../types';

const vehicleTypeIcon: Record<string, string> = {
  wheelchair_van: '♿',
  stretcher_van: '🛏',
  ambulatory: '🚐',
  sedan: '🚗',
  suv: '🚙',
};

function VehicleCard({ vehicle, onClick }: { vehicle: Vehicle; onClick: () => void }) {
  const driver = mockDrivers.find(d => d.vehicleId === vehicle.id);
  const today = new Date('2026-05-06');
  const nextServiceDate = new Date(vehicle.nextService);
  const daysToService = Math.ceil((nextServiceDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const serviceWarning = daysToService <= 30;
  const inspExpDate = new Date(vehicle.inspectionExpiry);
  const daysToInsp = Math.ceil((inspExpDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const inspWarning = daysToInsp <= 60;

  const statusColor: Record<string, string> = {
    available: 'border-l-green-400',
    in_service: 'border-l-blue-400',
    maintenance: 'border-l-orange-400',
    out_of_service: 'border-l-red-400',
  };

  return (
    <div
      className={`card p-5 hover:shadow-md cursor-pointer transition-shadow border-l-4 ${statusColor[vehicle.status]}`}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl">
          {vehicleTypeIcon[vehicle.type]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
            <StatusBadge status={vehicle.status} />
          </div>
          <div className="flex flex-wrap gap-3 mt-1.5 text-sm text-gray-600">
            <span className="font-mono font-medium text-blue-700">{vehicle.plate}</span>
            <span className="text-gray-300">|</span>
            <span className="capitalize">{vehicle.type.replace('_', ' ')}</span>
            <span className="text-gray-300">|</span>
            <span>{vehicle.color}</span>
            <span className="text-gray-300">|</span>
            <span>{vehicle.mileage.toLocaleString()} mi</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-3">
            {serviceWarning && (
              <span className="inline-flex items-center gap-1 text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                <AlertTriangle className="w-3 h-3" /> Service in {daysToService}d
              </span>
            )}
            {inspWarning && (
              <span className="inline-flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                <AlertTriangle className="w-3 h-3" /> Inspection exp. {daysToInsp}d
              </span>
            )}
            {!serviceWarning && !inspWarning && (
              <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Compliance OK
              </span>
            )}
          </div>
        </div>

        <div className="text-right shrink-0 text-sm">
          {driver && (
            <>
              <p className="font-medium text-gray-900">{driver.name}</p>
              <p className="text-xs text-gray-400">Assigned driver</p>
            </>
          )}
          {!driver && vehicle.status === 'available' && (
            <p className="text-xs text-gray-400">No driver</p>
          )}
          {vehicle.status === 'maintenance' && (
            <p className="text-xs text-orange-600">In maintenance</p>
          )}
        </div>
      </div>
    </div>
  );
}

function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const driver = mockDrivers.find(d => d.vehicleId === vehicle.id);
  const today = new Date('2026-05-06');

  const fields = [
    { label: 'VIN', value: vehicle.vin, mono: true },
    { label: 'License Plate', value: vehicle.plate, mono: true },
    { label: 'Type', value: vehicle.type.replace(/_/g, ' '), capitalize: true },
    { label: 'Year / Make / Model', value: `${vehicle.year} ${vehicle.make} ${vehicle.model}` },
    { label: 'Color', value: vehicle.color },
    { label: 'Capacity', value: `${vehicle.capacity} passenger(s)` },
    { label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} mi` },
    { label: 'Last Service', value: vehicle.lastService },
    { label: 'Next Service', value: vehicle.nextService },
    { label: 'Insurance Expiry', value: vehicle.insuranceExpiry },
    { label: 'Inspection Expiry', value: vehicle.inspectionExpiry },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="text-4xl w-16 h-16 flex items-center justify-center bg-gray-50 rounded-xl">
          {vehicleTypeIcon[vehicle.type]}
        </div>
        <div>
          <h3 className="text-xl font-bold">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
          <StatusBadge status={vehicle.status} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        {fields.map(f => (
          <div key={f.label}>
            <span className="text-gray-500">{f.label}</span>
            <p className={`font-medium mt-0.5 ${f.mono ? 'font-mono' : ''} ${f.capitalize ? 'capitalize' : ''}`}>{f.value}</p>
          </div>
        ))}
      </div>

      {driver && (
        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-xs font-semibold text-blue-700 mb-2">Assigned Driver</p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold">
              {driver.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-medium">{driver.name}</p>
              <p className="text-sm text-gray-500">{driver.phone}</p>
            </div>
            <StatusBadge status={driver.status} />
          </div>
        </div>
      )}

      {/* Compliance checklist */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Compliance</p>
        <div className="space-y-2">
          {[
            { label: 'Insurance', expiry: vehicle.insuranceExpiry },
            { label: 'Inspection', expiry: vehicle.inspectionExpiry },
            { label: 'Next Service', expiry: vehicle.nextService },
          ].map(item => {
            const exp = new Date(item.expiry);
            const days = Math.ceil((exp.getTime() - today.getTime()) / 86400000);
            const ok = days > 60;
            return (
              <div key={item.label} className={`flex items-center justify-between p-2.5 rounded-lg ${ok ? 'bg-green-50' : 'bg-red-50'}`}>
                <div className="flex items-center gap-2">
                  {ok
                    ? <CheckCircle2 className="w-4 h-4 text-green-600" />
                    : <AlertTriangle className="w-4 h-4 text-red-500" />
                  }
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <span className={`text-xs font-medium ${ok ? 'text-green-700' : 'text-red-600'}`}>
                  {item.expiry} ({days}d)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button className="btn-primary flex-1">Edit Vehicle</button>
        <button className="btn-secondary">Log Service</button>
        <button className="btn-secondary">Schedule Maintenance</button>
      </div>
    </div>
  );
}

export default function Fleet() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = mockVehicles.filter(v => {
    const matchType = typeFilter === 'all' || v.type === typeFilter;
    const matchStatus = statusFilter === 'all' || v.status === statusFilter;
    const q = search.toLowerCase();
    return matchType && matchStatus && (!q || v.plate.toLowerCase().includes(q) || `${v.make} ${v.model}`.toLowerCase().includes(q));
  });

  const counts = { available: 0, in_service: 0, maintenance: 0, out_of_service: 0 };
  mockVehicles.forEach(v => { (counts as any)[v.status]++; });

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Vehicles', count: mockVehicles.length, color: 'text-gray-900' },
          { label: 'Available', count: counts.available, color: 'text-green-700' },
          { label: 'In Service', count: counts.in_service, color: 'text-blue-700' },
          { label: 'Maintenance', count: counts.maintenance + counts.out_of_service, color: 'text-orange-600' },
        ].map(s => (
          <div key={s.label} className="card p-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search by plate or vehicle…" className="input pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input w-auto" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option value="wheelchair_van">Wheelchair Van</option>
          <option value="stretcher_van">Stretcher Van</option>
          <option value="ambulatory">Ambulatory</option>
          <option value="sedan">Sedan</option>
        </select>
        <select className="input w-auto" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="in_service">In Service</option>
          <option value="maintenance">Maintenance</option>
          <option value="out_of_service">Out of Service</option>
        </select>
        <button onClick={() => setShowAdd(true)} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add Vehicle
        </button>
      </div>

      {/* Vehicle list */}
      <div className="space-y-3">
        {filtered.map(v => (
          <VehicleCard key={v.id} vehicle={v} onClick={() => setSelected(v)} />
        ))}
        {filtered.length === 0 && (
          <div className="card p-12 text-center text-gray-400">
            <Truck className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No vehicles found</p>
          </div>
        )}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Vehicle Details" size="lg">
        {selected && <VehicleDetail vehicle={selected} />}
      </Modal>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Vehicle" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs text-gray-500 mb-1 block">Make</label><input className="input" placeholder="e.g. Toyota" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Model</label><input className="input" placeholder="e.g. Sienna" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Year</label><input className="input" type="number" placeholder="2024" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Color</label><input className="input" placeholder="e.g. White" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">License Plate</label><input className="input" placeholder="FL-XXX-000" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">VIN</label><input className="input" placeholder="17-char VIN" /></div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Vehicle Type</label>
              <select className="input">
                <option value="ambulatory">Ambulatory</option>
                <option value="wheelchair_van">Wheelchair Van</option>
                <option value="stretcher_van">Stretcher Van</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
              </select>
            </div>
            <div><label className="text-xs text-gray-500 mb-1 block">Passenger Capacity</label><input className="input" type="number" placeholder="4" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Current Mileage</label><input className="input" type="number" placeholder="0" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Insurance Expiry</label><input className="input" type="date" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Inspection Expiry</label><input className="input" type="date" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Next Service Date</label><input className="input" type="date" /></div>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1" onClick={() => setShowAdd(false)}>Add Vehicle</button>
            <button className="btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
