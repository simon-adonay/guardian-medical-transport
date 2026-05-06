import { useState, useEffect } from 'react';
import { Navigation, MapPin, Phone, Clock, User, RefreshCw, Zap } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { mockTrips, mockDrivers, mockVehicles } from '../data/mockData';

interface VehicleMarker {
  id: string;
  plate: string;
  driverName: string;
  tripId?: string;
  patientName?: string;
  status: string;
  x: number;
  y: number;
  heading: number;
  speed: number;
}

function generateMarkers(): VehicleMarker[] {
  return mockVehicles
    .filter(v => v.lat && v.lng)
    .map((v, i) => {
      const driver = mockDrivers.find(d => d.vehicleId === v.id);
      const trip = mockTrips.find(t => t.vehicleId === v.id && ['in_progress', 'en_route_pickup', 'at_pickup'].includes(t.status));
      return {
        id: v.id,
        plate: v.plate,
        driverName: driver?.name ?? 'Unassigned',
        tripId: trip?.id,
        patientName: trip?.patientName,
        status: v.status,
        x: 15 + (i % 4) * 20 + Math.random() * 8,
        y: 20 + Math.floor(i / 4) * 30 + Math.random() * 10,
        heading: Math.random() * 360,
        speed: trip ? Math.floor(20 + Math.random() * 35) : 0,
      };
    });
}

const MIAMI_LANDMARKS = [
  { name: 'Jackson Memorial Hospital', x: 35, y: 45 },
  { name: 'UM Hospital', x: 55, y: 65 },
  { name: 'Mercy Hospital', x: 50, y: 55 },
  { name: 'Baptist Hospital', x: 60, y: 70 },
  { name: 'Aventura Hospital', x: 70, y: 20 },
];

export default function Tracking() {
  const [markers, setMarkers] = useState<VehicleMarker[]>(generateMarkers);
  const [selected, setSelected] = useState<VehicleMarker | null>(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [tracking, setTracking] = useState(true);

  useEffect(() => {
    if (!tracking) return;
    const interval = setInterval(() => {
      setMarkers(prev => prev.map(m => ({
        ...m,
        x: Math.max(5, Math.min(90, m.x + (Math.random() - 0.5) * 2)),
        y: Math.max(5, Math.min(90, m.y + (Math.random() - 0.5) * 2)),
        heading: (m.heading + Math.random() * 10 - 5) % 360,
        speed: m.status === 'in_service' ? Math.floor(20 + Math.random() * 35) : 0,
      })));
      setLastUpdate(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, [tracking]);

  const activeTrips = mockTrips.filter(t =>
    ['in_progress', 'en_route_pickup', 'at_pickup', 'assigned'].includes(t.status)
  );

  const statusColor: Record<string, string> = {
    in_service: '#2563eb',
    available: '#16a34a',
    maintenance: '#d97706',
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className={`w-2 h-2 rounded-full ${tracking ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
          {tracking ? 'Live tracking' : 'Paused'}
        </div>
        <span className="text-xs text-gray-400">Updated {lastUpdate.toLocaleTimeString()}</span>
        <button
          onClick={() => setTracking(v => !v)}
          className={`btn-secondary gap-2 text-xs ${tracking ? '' : 'border-blue-300 text-blue-700'}`}
        >
          <Zap className="w-3.5 h-3.5" />
          {tracking ? 'Pause' : 'Resume'} Live
        </button>
        <button onClick={() => { setMarkers(generateMarkers()); setLastUpdate(new Date()); }} className="btn-secondary gap-2 text-xs">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
        <div className="ml-auto flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-600 inline-block" /> On Trip</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-500 inline-block" /> Available</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-orange-400 inline-block" /> Maintenance</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map */}
        <div className="card lg:col-span-2 relative overflow-hidden" style={{ minHeight: '480px' }}>
          {/* Simulated map background */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #e8f4f8 0%, #d4e8f0 25%, #e8f0e8 50%, #f0e8d4 75%, #e8e8f0 100%)',
            }}
          >
            {/* Grid lines (streets) */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={`h${i}`} className="absolute w-full border-t border-white/60" style={{ top: `${i * 10}%`, height: 1 }} />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={`v${i}`} className="absolute h-full border-l border-white/60" style={{ left: `${i * 10}%`, width: 1 }} />
            ))}
            {/* Major roads */}
            <div className="absolute bg-amber-200/70" style={{ top: '40%', left: 0, right: 0, height: 4 }} />
            <div className="absolute bg-amber-200/70" style={{ top: '65%', left: 0, right: 0, height: 4 }} />
            <div className="absolute bg-amber-200/70" style={{ top: 0, bottom: 0, left: '30%', width: 4 }} />
            <div className="absolute bg-amber-200/70" style={{ top: 0, bottom: 0, left: '65%', width: 4 }} />
            {/* Water */}
            <div className="absolute bg-blue-200/60 rounded-tl-full" style={{ bottom: 0, right: 0, width: '20%', height: '25%' }} />

            {/* Hospital landmarks */}
            {MIAMI_LANDMARKS.map(lm => (
              <div
                key={lm.name}
                className="absolute flex flex-col items-center gap-0.5"
                style={{ left: `${lm.x}%`, top: `${lm.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="w-4 h-4 bg-red-500/80 rounded-sm flex items-center justify-center text-white text-[8px] font-bold">H</div>
                <span className="text-[7px] bg-white/80 px-1 rounded text-gray-700 whitespace-nowrap hidden sm:block">{lm.name}</span>
              </div>
            ))}

            {/* Vehicle markers */}
            {markers.map(marker => (
              <div
                key={marker.id}
                className="absolute cursor-pointer group"
                style={{
                  left: `${marker.x}%`,
                  top: `${marker.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: selected?.id === marker.id ? 20 : 10,
                }}
                onClick={() => setSelected(selected?.id === marker.id ? null : marker)}
              >
                <div
                  className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold transition-transform group-hover:scale-110 ${selected?.id === marker.id ? 'scale-125' : ''}`}
                  style={{
                    background: statusColor[marker.status] ?? '#6b7280',
                    transform: `rotate(${marker.heading}deg)`,
                  }}
                >
                  <Navigation className="w-4 h-4" style={{ transform: 'rotate(-45deg)' }} />
                </div>
                {/* Tooltip */}
                <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg pointer-events-none transition-opacity ${selected?.id === marker.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                  <p className="font-semibold">{marker.plate}</p>
                  <p className="text-gray-300">{marker.driverName}</p>
                  {marker.speed > 0 && <p className="text-gray-300">{marker.speed} mph</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Map overlay label */}
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-xs font-medium text-gray-700 shadow">
            📍 Miami-Dade County, FL
          </div>
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-gray-500">
            Simulated GPS
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-3">
          {/* Selected vehicle detail */}
          {selected && (
            <div className="card p-4 border-2 border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Vehicle Detail</h3>
                <button onClick={() => setSelected(null)} className="text-xs text-gray-400 hover:text-gray-600">Close</button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Plate</span>
                  <span className="font-mono font-medium">{selected.plate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Driver</span>
                  <span className="font-medium">{selected.driverName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Speed</span>
                  <span className="font-medium">{selected.speed} mph</span>
                </div>
                {selected.patientName && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Patient</span>
                    <span className="font-medium">{selected.patientName}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Status</span>
                  <StatusBadge status={selected.status as any} />
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="btn-secondary text-xs flex-1 gap-1"><Phone className="w-3 h-3" /> Call</button>
                <button className="btn-secondary text-xs flex-1">Message</button>
              </div>
            </div>
          )}

          {/* Active trips list */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Active Trips ({activeTrips.length})</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {activeTrips.map(trip => (
                <div key={trip.id} className="p-3 bg-gray-50 rounded-xl text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <StatusBadge status={trip.status} />
                    <span className="text-xs text-gray-400">{trip.scheduledPickupTime}</span>
                  </div>
                  <p className="font-medium text-gray-900">{trip.patientName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{trip.driverName ?? 'Unassigned'}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <p className="text-xs text-gray-500 truncate">{trip.dropoffAddress.street}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All vehicles status */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Fleet Status</h3>
            <div className="space-y-2">
              {mockVehicles.map(v => {
                const d = mockDrivers.find(dr => dr.vehicleId === v.id);
                return (
                  <div key={v.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-mono font-medium text-blue-700">{v.plate}</p>
                      <p className="text-xs text-gray-400">{d?.name ?? 'No driver'}</p>
                    </div>
                    <StatusBadge status={v.status} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
