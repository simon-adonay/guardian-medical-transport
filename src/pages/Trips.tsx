import { useState } from 'react';
import {
  Plus, Filter, Search, Download, MapPin, Clock, User, Car,
  ChevronDown, Phone, AlertCircle, CheckCircle2, RefreshCw
} from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import { mockTrips, mockDrivers, mockVehicles } from '../data/mockData';
import type { Trip, TripStatus } from '../types';

const statusFilters: { value: 'all' | TripStatus; label: string }[] = [
  { value: 'all', label: 'All Trips' },
  { value: 'pending', label: 'Pending' },
  { value: 'assigned', label: 'Assigned' },
  { value: 'en_route_pickup', label: 'En Route' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

function TripDetail({ trip, onClose }: { trip: Trip; onClose: () => void }) {
  const [driverId, setDriverId] = useState(trip.driverId ?? '');
  const [vehicleId, setVehicleId] = useState(trip.vehicleId ?? '');
  const availableDrivers = mockDrivers.filter(d => d.status === 'available' || d.id === trip.driverId);
  const availableVehicles = mockVehicles.filter(v => v.status === 'available' || v.id === trip.vehicleId);

  return (
    <div className="space-y-5">
      {/* Status & IDs */}
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={trip.status} />
        {trip.priorityLevel !== 'routine' && (
          <span className={`badge ${trip.priorityLevel === 'critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
            {trip.priorityLevel.toUpperCase()}
          </span>
        )}
        {trip.requiresWheelchair && <span className="badge bg-purple-100 text-purple-700">Wheelchair</span>}
        {trip.requiresStretcher && <span className="badge bg-red-100 text-red-700">Stretcher</span>}
        {trip.willCall && <span className="badge bg-yellow-100 text-yellow-700">Will Call</span>}
        {trip.roundTrip && <span className="badge bg-blue-100 text-blue-700">Round Trip</span>}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div><span className="text-gray-500">Broker Trip ID</span><p className="font-mono font-medium mt-0.5">{trip.brokerTripId}</p></div>
        <div><span className="text-gray-500">Broker</span><p className="font-medium mt-0.5">{trip.brokerName}</p></div>
        <div><span className="text-gray-500">Scheduled Date</span><p className="font-medium mt-0.5">{trip.scheduledDate}</p></div>
        <div><span className="text-gray-500">Pickup Time</span><p className="font-medium mt-0.5">{trip.scheduledPickupTime}</p></div>
        {trip.appointmentTime && <div><span className="text-gray-500">Appointment</span><p className="font-medium mt-0.5">{trip.appointmentTime}</p></div>}
        <div><span className="text-gray-500">Distance</span><p className="font-medium mt-0.5">{trip.distance} mi</p></div>
        <div><span className="text-gray-500">Est. Duration</span><p className="font-medium mt-0.5">{trip.estimatedDuration} min</p></div>
        <div><span className="text-gray-500">Rate</span><p className="font-medium mt-0.5">${trip.totalAmount.toFixed(2)}</p></div>
      </div>

      {/* Patient */}
      <div className="bg-blue-50 rounded-xl p-4">
        <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-2">Patient</p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="text-gray-500">Name</span><p className="font-medium">{trip.patientName}</p></div>
          <div><span className="text-gray-500">Mobility</span><p className="font-medium capitalize">{trip.patientMobility}</p></div>
          <div><span className="text-gray-500">Phone</span><p className="font-medium">{trip.patientPhone}</p></div>
        </div>
      </div>

      {/* Route */}
      <div className="space-y-2">
        <div className="flex gap-3 items-start">
          <div className="flex flex-col items-center gap-1 pt-1">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div className="w-0.5 h-6 bg-gray-200" />
            <div className="w-3 h-3 rounded-full bg-red-500" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="bg-green-50 border border-green-100 rounded-lg px-3 py-2 text-sm">
              <p className="text-xs text-green-700 font-semibold">PICKUP</p>
              <p className="font-medium">{trip.pickupAddress.street}</p>
              <p className="text-gray-500 text-xs">{trip.pickupAddress.city}, {trip.pickupAddress.state} {trip.pickupAddress.zip}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-sm">
              <p className="text-xs text-red-700 font-semibold">DROP-OFF</p>
              <p className="font-medium">{trip.dropoffAddress.street}</p>
              <p className="text-gray-500 text-xs">{trip.dropoffAddress.city}, {trip.dropoffAddress.state} {trip.dropoffAddress.zip}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Assign Driver & Vehicle */}
      {['pending', 'assigned'].includes(trip.status) && (
        <div className="border-t border-gray-100 pt-4 space-y-3">
          <p className="text-sm font-semibold text-gray-900">Assign Driver & Vehicle</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Driver</label>
              <select className="input" value={driverId} onChange={e => setDriverId(e.target.value)}>
                <option value="">Select driver…</option>
                {availableDrivers.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.status})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Vehicle</label>
              <select className="input" value={vehicleId} onChange={e => setVehicleId(e.target.value)}>
                <option value="">Select vehicle…</option>
                {availableVehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.plate} — {v.make} {v.model} ({v.type.replace('_', ' ')})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-primary flex-1">Assign Trip</button>
            <button className="btn-secondary">Cancel Trip</button>
          </div>
        </div>
      )}

      {trip.notes && (
        <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 text-sm">
          <p className="font-semibold text-yellow-800 mb-1">Notes</p>
          <p className="text-yellow-700">{trip.notes}</p>
        </div>
      )}
    </div>
  );
}

export default function Trips() {
  const [statusFilter, setStatusFilter] = useState<'all' | TripStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showNewTrip, setShowNewTrip] = useState(false);

  const filtered = mockTrips.filter(t => {
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      t.patientName.toLowerCase().includes(q) ||
      t.brokerTripId.toLowerCase().includes(q) ||
      t.brokerName.toLowerCase().includes(q) ||
      t.driverName?.toLowerCase().includes(q) ||
      t.pickupAddress.street.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const counts: Record<string, number> = {};
  mockTrips.forEach(t => { counts[t.status] = (counts[t.status] ?? 0) + 1; });

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by patient, trip ID, driver…"
            className="input pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-secondary gap-2">
          <Filter className="w-4 h-4" /> Filter
        </button>
        <button className="btn-secondary gap-2">
          <Download className="w-4 h-4" /> Export
        </button>
        <button onClick={() => setShowNewTrip(true)} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> New Trip
        </button>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {statusFilters.map(sf => (
          <button
            key={sf.value}
            onClick={() => setStatusFilter(sf.value)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              statusFilter === sf.value
                ? 'bg-blue-700 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
            }`}
          >
            {sf.label}
            {sf.value !== 'all' && counts[sf.value] ? (
              <span className="ml-1.5 opacity-75">({counts[sf.value]})</span>
            ) : sf.value === 'all' ? (
              <span className="ml-1.5 opacity-75">({mockTrips.length})</span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Trip cards */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="card p-12 text-center text-gray-400">
            <Car className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="font-medium">No trips found</p>
          </div>
        )}
        {filtered.map(trip => (
          <div
            key={trip.id}
            className="card p-4 hover:shadow-md cursor-pointer transition-shadow"
            onClick={() => setSelectedTrip(trip)}
          >
            <div className="flex flex-wrap items-start gap-3">
              {/* Left */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <StatusBadge status={trip.status} />
                  {trip.priorityLevel !== 'routine' && (
                    <span className="badge bg-orange-100 text-orange-700">{trip.priorityLevel}</span>
                  )}
                  {trip.requiresWheelchair && <span className="badge bg-purple-100 text-purple-700 text-xs">WC</span>}
                  {trip.requiresStretcher && <span className="badge bg-red-100 text-red-700 text-xs">STR</span>}
                  {trip.roundTrip && <span className="badge bg-blue-100 text-blue-700 text-xs">RT</span>}
                  <span className="text-xs text-gray-400 font-mono">{trip.brokerTripId}</span>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm font-semibold text-gray-900">{trip.patientName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm text-gray-600">{trip.scheduledDate} at {trip.scheduledPickupTime}</span>
                  </div>
                  {trip.driverName && (
                    <div className="flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-sm text-gray-600">{trip.driverName}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 mt-2">
                  <div className="flex items-start gap-1.5 text-xs text-gray-500 flex-1 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    <span className="truncate">{trip.pickupAddress.street}, {trip.pickupAddress.city}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-xs text-gray-500 flex-1 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span className="truncate">{trip.dropoffAddress.street}, {trip.dropoffAddress.city}</span>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="text-right shrink-0">
                <p className="text-lg font-bold text-gray-900">${trip.totalAmount.toFixed(2)}</p>
                <p className="text-xs text-gray-400">{trip.distance} mi · {trip.brokerName}</p>
                {!trip.driverId && trip.status === 'pending' && (
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-orange-600 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" /> Needs assignment
                  </span>
                )}
                {trip.status === 'completed' && (
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Done
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trip Detail Modal */}
      <Modal
        open={!!selectedTrip}
        onClose={() => setSelectedTrip(null)}
        title={selectedTrip ? `Trip Details — ${selectedTrip.brokerTripId}` : ''}
        size="lg"
      >
        {selectedTrip && (
          <TripDetail trip={selectedTrip} onClose={() => setSelectedTrip(null)} />
        )}
      </Modal>

      {/* New Trip Modal */}
      <Modal open={showNewTrip} onClose={() => setShowNewTrip(false)} title="Add New Trip" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Broker</label>
              <select className="input"><option>MTM</option><option>ModivCare</option><option>Veyo</option><option>LogistiCare</option></select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Broker Trip ID</label>
              <input className="input" placeholder="e.g. MTM-2026-12345" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Patient Name</label>
              <input className="input" placeholder="Full name" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Patient Phone</label>
              <input className="input" placeholder="(555) 000-0000" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Pickup Date</label>
              <input className="input" type="date" defaultValue="2026-05-06" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Pickup Time</label>
              <input className="input" type="time" />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-gray-500 mb-1 block">Pickup Address</label>
              <input className="input" placeholder="Street address, city, state, zip" />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-gray-500 mb-1 block">Drop-off Address</label>
              <input className="input" placeholder="Street address, city, state, zip" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Mobility Need</label>
              <select className="input">
                <option>Ambulatory</option>
                <option>Wheelchair</option>
                <option>Stretcher</option>
                <option>Bariatric</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Priority</label>
              <select className="input"><option>Routine</option><option>Urgent</option><option>Critical</option></select>
            </div>
            <div className="col-span-2">
              <label className="text-xs text-gray-500 mb-1 block">Notes</label>
              <textarea className="input" rows={2} placeholder="Special instructions…" />
            </div>
            <div className="col-span-2 flex gap-4 flex-wrap">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" /> Round Trip
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" /> Will Call
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" /> Wheelchair Required
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" /> Stretcher Required
              </label>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1" onClick={() => setShowNewTrip(false)}>Create Trip</button>
            <button className="btn-secondary" onClick={() => setShowNewTrip(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
