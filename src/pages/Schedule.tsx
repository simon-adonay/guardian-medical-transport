import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, User } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { mockTrips, mockDrivers } from '../data/mockData';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';

const hours = Array.from({ length: 14 }, (_, i) => i + 6); // 6am to 7pm

function formatHour(h: number) {
  if (h === 12) return '12 PM';
  if (h < 12) return `${h} AM`;
  return `${h - 12} PM`;
}

export default function Schedule() {
  const [viewMode, setViewMode] = useState<'day' | 'week'>('week');
  const [currentDate, setCurrentDate] = useState(new Date('2026-05-06'));
  const [driverFilter, setDriverFilter] = useState('all');

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const navigate = (dir: number) => {
    setCurrentDate(prev => addDays(prev, viewMode === 'day' ? dir : dir * 7));
  };

  const filteredDrivers = driverFilter === 'all'
    ? mockDrivers
    : mockDrivers.filter(d => d.id === driverFilter);

  const tripsForDate = (date: Date) =>
    mockTrips.filter(t => {
      const match = isSameDay(new Date(t.scheduledDate), date);
      const driverMatch = driverFilter === 'all' || t.driverId === driverFilter;
      return match && driverMatch;
    });

  const tripColor: Record<string, string> = {
    pending: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    assigned: 'bg-blue-100 border-blue-300 text-blue-800',
    en_route_pickup: 'bg-indigo-100 border-indigo-300 text-indigo-800',
    in_progress: 'bg-teal-100 border-teal-300 text-teal-800',
    completed: 'bg-green-100 border-green-300 text-green-800',
    cancelled: 'bg-gray-100 border-gray-300 text-gray-600',
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button onClick={() => navigate(-1)} className="p-2 rounded-lg hover:bg-gray-100">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentDate(new Date('2026-05-06'))}
            className="px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50 rounded-lg"
          >
            Today
          </button>
          <button onClick={() => navigate(1)} className="p-2 rounded-lg hover:bg-gray-100">
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold text-gray-900 ml-2">
            {viewMode === 'day'
              ? format(currentDate, 'MMMM d, yyyy')
              : `${format(weekStart, 'MMM d')} – ${format(addDays(weekStart, 6), 'MMM d, yyyy')}`
            }
          </span>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <select
            className="input w-auto text-sm"
            value={driverFilter}
            onChange={e => setDriverFilter(e.target.value)}
          >
            <option value="all">All Drivers</option>
            {mockDrivers.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            {(['day', 'week'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                  viewMode === mode ? 'bg-blue-700 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button className="btn-primary gap-2">
            <Plus className="w-4 h-4" /> Schedule Trip
          </button>
        </div>
      </div>

      {/* Week View */}
      {viewMode === 'week' && (
        <div className="card overflow-hidden">
          {/* Header */}
          <div className="grid border-b border-gray-200" style={{ gridTemplateColumns: '60px repeat(7, 1fr)' }}>
            <div className="border-r border-gray-100" />
            {weekDays.map(day => {
              const isToday = isSameDay(day, new Date('2026-05-06'));
              const dayTrips = tripsForDate(day);
              return (
                <div
                  key={day.toISOString()}
                  className={`p-3 text-center border-r border-gray-100 last:border-0 ${isToday ? 'bg-blue-50' : ''}`}
                >
                  <p className="text-xs font-medium text-gray-500">{format(day, 'EEE')}</p>
                  <p className={`text-lg font-bold mt-0.5 ${isToday ? 'text-blue-700' : 'text-gray-900'}`}>
                    {format(day, 'd')}
                  </p>
                  {dayTrips.length > 0 && (
                    <span className={`badge ${isToday ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-600'} text-xs`}>
                      {dayTrips.length} trips
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time grid */}
          <div className="overflow-y-auto max-h-[520px]">
            {hours.map(hour => (
              <div
                key={hour}
                className="grid border-b border-gray-50 last:border-0"
                style={{ gridTemplateColumns: '60px repeat(7, 1fr)', minHeight: 60 }}
              >
                <div className="border-r border-gray-100 px-2 py-1 text-right">
                  <span className="text-xs text-gray-400">{formatHour(hour)}</span>
                </div>
                {weekDays.map(day => {
                  const isToday = isSameDay(day, new Date('2026-05-06'));
                  const cellTrips = tripsForDate(day).filter(t => {
                    const [h] = t.scheduledPickupTime.split(':').map(Number);
                    return h === hour;
                  });
                  return (
                    <div
                      key={day.toISOString()}
                      className={`border-r border-gray-100 last:border-0 p-1 space-y-1 ${isToday ? 'bg-blue-50/40' : ''}`}
                    >
                      {cellTrips.map(trip => (
                        <div
                          key={trip.id}
                          className={`text-xs rounded border px-1.5 py-1 truncate cursor-pointer hover:opacity-80 transition-opacity ${tripColor[trip.status] ?? 'bg-gray-100'}`}
                        >
                          <p className="font-semibold truncate">{trip.scheduledPickupTime} {trip.patientName.split(' ')[0]}</p>
                          <p className="truncate opacity-75">{trip.driverName ?? 'Unassigned'}</p>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day View */}
      {viewMode === 'day' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Timeline */}
          <div className="card lg:col-span-2 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-900">{format(currentDate, 'EEEE, MMMM d, yyyy')}</h3>
            </div>
            <div className="overflow-y-auto max-h-[500px]">
              {hours.map(hour => {
                const cellTrips = tripsForDate(currentDate).filter(t => {
                  const [h] = t.scheduledPickupTime.split(':').map(Number);
                  return h === hour;
                });
                return (
                  <div key={hour} className="flex gap-3 px-4 py-2 border-b border-gray-50 min-h-[56px]">
                    <div className="w-14 text-right text-xs text-gray-400 pt-1 shrink-0">{formatHour(hour)}</div>
                    <div className="flex-1 space-y-1">
                      {cellTrips.map(trip => (
                        <div
                          key={trip.id}
                          className={`rounded-xl px-3 py-2 border text-sm cursor-pointer ${tripColor[trip.status] ?? 'bg-gray-50'}`}
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{trip.patientName}</p>
                            <StatusBadge status={trip.status} />
                          </div>
                          <p className="text-xs mt-0.5 opacity-75">
                            {trip.scheduledPickupTime} · {trip.driverName ?? 'Unassigned'} · {trip.brokerName}
                          </p>
                          <p className="text-xs mt-0.5 opacity-75 truncate">
                            {trip.pickupAddress.street} → {trip.dropoffAddress.street}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Driver schedule sidebar */}
          <div className="space-y-3">
            {mockDrivers.slice(0, 4).map(driver => {
              const driverTrips = tripsForDate(currentDate).filter(t => t.driverId === driver.id);
              return (
                <div key={driver.id} className="card p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">
                      {driver.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{driver.name}</p>
                    </div>
                    <StatusBadge status={driver.status} />
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{driverTrips.length} trip(s) today</p>
                  <div className="space-y-1">
                    {driverTrips.map(t => (
                      <div key={t.id} className="flex items-center gap-2 text-xs">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">{t.scheduledPickupTime}</span>
                        <span className="text-gray-400 truncate">{t.patientName}</span>
                      </div>
                    ))}
                    {driverTrips.length === 0 && (
                      <p className="text-xs text-gray-400 italic">No trips scheduled</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
