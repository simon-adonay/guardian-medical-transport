import { useState } from 'react';
import { Plus, Phone, Mail, TrendingUp, Download, RefreshCw, ExternalLink, DollarSign } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import { mockBrokers, mockTrips } from '../data/mockData';
import type { Broker } from '../types';

const pendingLoads = [
  { id: 'l1', brokerId: 'b1', brokerTripId: 'MTM-2026-84430', patient: 'Eleanor Hayes', pickup: '350 NW 42nd Ave, Miami', dropoff: 'Jackson Memorial Hospital', time: '08:00', date: '2026-05-07', type: 'Wheelchair', rate: 46.20 },
  { id: 'l2', brokerId: 'b1', brokerTripId: 'MTM-2026-84431', patient: 'Thomas Grant', pickup: '5820 Bird Rd, Miami', dropoff: 'Baptist Hospital', time: '09:30', date: '2026-05-07', type: 'Ambulatory', rate: 38.50 },
  { id: 'l3', brokerId: 'b2', brokerTripId: 'MOD-2026-33125', patient: 'Alice Novak', pickup: '1120 SW 27th Ave, Miami', dropoff: 'Mercy Hospital', time: '11:00', date: '2026-05-07', type: 'Ambulatory', rate: 35.80 },
  { id: 'l4', brokerId: 'b3', brokerTripId: 'VEY-2026-17850', patient: 'George Willis', pickup: '8200 SW 42nd St, Miami', dropoff: 'UM Hospital', time: '13:00', date: '2026-05-07', type: 'Wheelchair', rate: 52.40 },
  { id: 'l5', brokerId: 'b4', brokerTripId: 'LOG-2026-10040', patient: 'Ruth Patterson', pickup: '3750 NW 79th St, Miami', dropoff: 'Aventura Hospital', time: '14:30', date: '2026-05-07', type: 'Stretcher', rate: 88.00 },
];

function BrokerCard({ broker, onClick }: { broker: Broker; onClick: () => void }) {
  const brokerTrips = mockTrips.filter(t => t.brokerId === broker.id);
  const completedToday = brokerTrips.filter(t => t.status === 'completed').length;

  return (
    <div className="card p-5 hover:shadow-md cursor-pointer transition-shadow" onClick={onClick}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0">
          {broker.code}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900">{broker.name}</h3>
            <StatusBadge status={broker.status} />
          </div>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
            <a href={`tel:${broker.contactPhone}`} onClick={e => e.stopPropagation()} className="flex items-center gap-1 hover:text-blue-600">
              <Phone className="w-3.5 h-3.5" /> {broker.contactPhone}
            </a>
            <a href={`mailto:${broker.contactEmail}`} onClick={e => e.stopPropagation()} className="flex items-center gap-1 hover:text-blue-600">
              <Mail className="w-3.5 h-3.5" /> {broker.contactEmail}
            </a>
          </div>
        </div>
        <div className="text-right shrink-0 space-y-1">
          <p className="text-lg font-bold text-gray-900">${broker.revenue.toLocaleString()}</p>
          <p className="text-xs text-gray-400">Total revenue</p>
          {broker.pendingLoads > 0 && (
            <span className="badge bg-orange-100 text-orange-700">{broker.pendingLoads} pending loads</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-50">
        {[
          { label: 'Total Loads', value: broker.totalLoads.toLocaleString() },
          { label: 'Completed', value: broker.completedLoads.toLocaleString() },
          { label: 'Rate/Mile', value: `$${broker.ratePerMile.toFixed(2)}` },
          { label: 'Contact', value: broker.contactName },
        ].map(s => (
          <div key={s.label} className="text-center">
            <p className="text-sm font-semibold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrokerDetail({ broker }: { broker: Broker }) {
  const brokerTrips = mockTrips.filter(t => t.brokerId === broker.id);
  const loads = pendingLoads.filter(l => l.brokerId === broker.id);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xl">
          {broker.code}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{broker.name}</h3>
          <StatusBadge status={broker.status} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-blue-700">{broker.totalLoads.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Total Loads</p>
        </div>
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-green-700">${(broker.revenue / 1000).toFixed(1)}k</p>
          <p className="text-xs text-gray-500">Revenue</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-orange-700">${broker.ratePerMile.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Rate / Mile</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div><span className="text-gray-500">Contact Name</span><p className="font-medium mt-0.5">{broker.contactName}</p></div>
        <div><span className="text-gray-500">Phone</span><p className="font-medium mt-0.5">{broker.contactPhone}</p></div>
        <div className="col-span-2"><span className="text-gray-500">Email</span><p className="font-medium mt-0.5">{broker.contactEmail}</p></div>
      </div>

      {loads.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Available Loads</p>
          <div className="space-y-2">
            {loads.map(l => (
              <div key={l.id} className="p-3 bg-orange-50 border border-orange-100 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{l.patient}</p>
                  <p className="text-xs text-gray-500">{l.brokerTripId} · {l.date} {l.time} · {l.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">${l.rate.toFixed(2)}</span>
                  <button className="btn-primary text-xs py-1 px-2">Accept</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Trips</p>
        <div className="space-y-2">
          {brokerTrips.slice(0, 4).map(t => (
            <div key={t.id} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{t.patientName}</p>
                <p className="text-xs text-gray-400">{t.scheduledDate} · {t.brokerTripId}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={t.status} />
                <span className="text-xs font-medium">${t.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button className="btn-primary flex-1">Import Loads</button>
        <button className="btn-secondary">Portal <ExternalLink className="w-3.5 h-3.5 ml-1" /></button>
        <button className="btn-secondary">Rate Sheet</button>
      </div>
    </div>
  );
}

export default function Brokers() {
  const [selected, setSelected] = useState<Broker | null>(null);
  const [showPending, setShowPending] = useState(false);
  const [acceptedLoads, setAcceptedLoads] = useState<Set<string>>(new Set());

  const totalPending = mockBrokers.reduce((s, b) => s + b.pendingLoads, 0);
  const totalRevenue = mockBrokers.reduce((s, b) => s + b.revenue, 0);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card p-4">
          <p className="text-2xl font-bold text-blue-700">{mockBrokers.filter(b => b.status === 'active').length}</p>
          <p className="text-xs text-gray-500">Active Brokers</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-orange-600">{totalPending}</p>
          <p className="text-xs text-gray-500">Pending Loads</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-green-700">${(totalRevenue / 1000).toFixed(0)}k</p>
          <p className="text-xs text-gray-500">Total Revenue</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-purple-700">{mockBrokers.reduce((s, b) => s + b.completedLoads, 0).toLocaleString()}</p>
          <p className="text-xs text-gray-500">Trips Completed</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 items-center">
        <button onClick={() => setShowPending(true)} className="btn-secondary gap-2 relative">
          <RefreshCw className="w-4 h-4" /> Import Available Loads
          {totalPending > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {totalPending}
            </span>
          )}
        </button>
        <button className="btn-secondary gap-2"><Download className="w-4 h-4" /> Export Report</button>
        <button className="btn-primary gap-2 ml-auto"><Plus className="w-4 h-4" /> Add Broker</button>
      </div>

      {/* Broker list */}
      <div className="space-y-3">
        {mockBrokers.map(broker => (
          <BrokerCard key={broker.id} broker={broker} onClick={() => setSelected(broker)} />
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Broker Details" size="lg">
        {selected && <BrokerDetail broker={selected} />}
      </Modal>

      {/* Pending loads modal */}
      <Modal open={showPending} onClose={() => setShowPending(false)} title="Available Loads from Brokers" size="xl">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Review and accept available loads from your connected brokers.</p>
          <div className="space-y-3">
            {pendingLoads.map(load => {
              const accepted = acceptedLoads.has(load.id);
              const broker = mockBrokers.find(b => b.id === load.brokerId);
              return (
                <div
                  key={load.id}
                  className={`p-4 rounded-xl border transition-all ${accepted ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="badge bg-blue-100 text-blue-700">{broker?.code}</span>
                        <span className="text-xs font-mono text-gray-500">{load.brokerTripId}</span>
                        <span className={`badge ${
                          load.type === 'Wheelchair' ? 'bg-purple-100 text-purple-700' :
                          load.type === 'Stretcher' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>{load.type}</span>
                      </div>
                      <p className="font-semibold text-gray-900">{load.patient}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{load.date} at {load.time}</p>
                      <p className="text-xs text-gray-400 mt-1">{load.pickup} → {load.dropoff}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xl font-bold text-gray-900">${load.rate.toFixed(2)}</p>
                      {accepted
                        ? <span className="text-xs text-green-600 font-medium">✓ Accepted</span>
                        : (
                          <button
                            className="btn-primary text-xs py-1 px-3 mt-1"
                            onClick={() => setAcceptedLoads(prev => new Set([...prev, load.id]))}
                          >
                            Accept Load
                          </button>
                        )
                      }
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              className="btn-primary flex-1"
              onClick={() => {
                setAcceptedLoads(new Set(pendingLoads.map(l => l.id)));
                setTimeout(() => setShowPending(false), 1000);
              }}
            >
              Accept All ({pendingLoads.length})
            </button>
            <button className="btn-secondary" onClick={() => setShowPending(false)}>Close</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
