import {
  Car, Users, Truck, DollarSign, Clock, CheckCircle, AlertTriangle, TrendingUp,
  MapPin, Phone, ArrowRight
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import { mockTrips, mockDrivers, mockNotifications, revenueChartData, tripsByBrokerData, weeklyTripsData } from '../data/mockData';

const today = '2026-05-06';
const todayTrips = mockTrips.filter(t => t.scheduledDate === today);

export default function Dashboard() {
  const navigate = useNavigate();
  const tripsCompleted = todayTrips.filter(t => t.status === 'completed').length;
  const tripsInProgress = todayTrips.filter(t => ['in_progress', 'en_route_pickup', 'at_pickup'].includes(t.status)).length;
  const tripsPending = todayTrips.filter(t => t.status === 'pending').length;
  const driversOnDuty = mockDrivers.filter(d => d.status !== 'off_duty').length;
  const driversAvailable = mockDrivers.filter(d => d.status === 'available').length;
  const revenueToday = todayTrips.filter(t => t.status === 'completed').reduce((s, t) => s + t.totalAmount, 0);
  const unreadNotifs = mockNotifications.filter(n => !n.read);

  const activeTrips = todayTrips.filter(t =>
    ['in_progress', 'en_route_pickup', 'at_pickup', 'assigned'].includes(t.status)
  );

  return (
    <div className="space-y-6">
      {/* Alerts bar */}
      {unreadNotifs.filter(n => n.severity === 'error' || n.severity === 'warning').length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-900">
              {unreadNotifs.filter(n => n.severity === 'error' || n.severity === 'warning').length} items need your attention
            </p>
            <p className="text-xs text-amber-700 mt-0.5">
              {unreadNotifs.filter(n => n.severity === 'error' || n.severity === 'warning').map(n => n.title).join(' · ')}
            </p>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Trips Today"
          value={todayTrips.length}
          sub={`${tripsCompleted} completed · ${tripsInProgress} active`}
          icon={<Car className="w-5 h-5 text-blue-700" />}
          iconBg="bg-blue-100"
          trend={{ value: 8, label: 'vs yesterday' }}
        />
        <StatCard
          label="Drivers On Duty"
          value={`${driversOnDuty}/${mockDrivers.length}`}
          sub={`${driversAvailable} available now`}
          icon={<Users className="w-5 h-5 text-teal-700" />}
          iconBg="bg-teal-100"
        />
        <StatCard
          label="Revenue Today"
          value={`$${revenueToday.toFixed(2)}`}
          sub="From completed trips"
          icon={<DollarSign className="w-5 h-5 text-green-700" />}
          iconBg="bg-green-100"
          trend={{ value: 12, label: 'vs yesterday' }}
        />
        <StatCard
          label="On-Time Rate"
          value="95.4%"
          sub="This week"
          icon={<Clock className="w-5 h-5 text-purple-700" />}
          iconBg="bg-purple-100"
          trend={{ value: 2, label: 'vs last week' }}
        />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Trips */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Active Trips</h2>
            <button onClick={() => navigate('/trips')} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {activeTrips.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">No active trips right now</p>
            )}
            {activeTrips.map(trip => (
              <div key={trip.id} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/trips')}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={trip.status} />
                    <span className="text-xs text-gray-400">{trip.brokerName} · {trip.brokerTripId}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{trip.patientName}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <p className="text-xs text-gray-500 truncate">
                      {trip.pickupAddress.street} → {trip.dropoffAddress.street}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-medium text-gray-700">{trip.driverName ?? 'Unassigned'}</p>
                  <p className="text-xs text-gray-400">{trip.scheduledPickupTime}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Status */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Driver Status</h2>
            <button onClick={() => navigate('/drivers')} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2">
            {mockDrivers.map(driver => (
              <div key={driver.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-bold shrink-0">
                  {driver.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{driver.name}</p>
                  <p className="text-xs text-gray-400 truncate">{driver.vehicleId ? `Vehicle ${driver.vehicleId.toUpperCase()}` : 'No vehicle'}</p>
                </div>
                <StatusBadge status={driver.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue */}
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-semibold text-gray-900 mb-4">Revenue — Last 6 Months</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueChartData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Trips by Broker */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Trips by Broker</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={tripsByBrokerData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
              >
                {tripsByBrokerData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Trips']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {tripsByBrokerData.map(b => (
              <div key={b.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: b.color }} />
                  <span className="text-gray-600">{b.name}</span>
                </div>
                <span className="font-medium text-gray-900">{b.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly trips */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Weekly Trips Overview</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyTripsData} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="completed" fill="#0f766e" name="Completed" radius={[3, 3, 0, 0]} />
            <Bar dataKey="cancelled" fill="#f87171" name="Cancelled" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pending trips needing action */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Unassigned Trips — Need Action</h2>
          <span className="badge bg-red-100 text-red-700">{tripsPending} pending</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="pb-2 font-medium text-gray-500">Broker Trip ID</th>
                <th className="pb-2 font-medium text-gray-500">Patient</th>
                <th className="pb-2 font-medium text-gray-500 hidden sm:table-cell">Pickup</th>
                <th className="pb-2 font-medium text-gray-500">Time</th>
                <th className="pb-2 font-medium text-gray-500 hidden md:table-cell">Type</th>
                <th className="pb-2 font-medium text-gray-500">Fare</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {todayTrips.filter(t => t.status === 'pending').map(trip => (
                <tr key={trip.id} className="hover:bg-gray-50">
                  <td className="py-2.5 font-mono text-xs text-gray-600">{trip.brokerTripId}</td>
                  <td className="py-2.5">
                    <div>
                      <p className="font-medium text-gray-900">{trip.patientName}</p>
                      <p className="text-xs text-gray-400">{trip.brokerName}</p>
                    </div>
                  </td>
                  <td className="py-2.5 text-gray-600 hidden sm:table-cell text-xs">{trip.pickupAddress.street}</td>
                  <td className="py-2.5 text-gray-600">{trip.scheduledPickupTime}</td>
                  <td className="py-2.5 hidden md:table-cell">
                    {trip.requiresWheelchair && <span className="badge bg-purple-100 text-purple-700">Wheelchair</span>}
                    {trip.requiresStretcher && <span className="badge bg-red-100 text-red-700">Stretcher</span>}
                    {!trip.requiresWheelchair && !trip.requiresStretcher && <span className="badge bg-gray-100 text-gray-600">Ambulatory</span>}
                  </td>
                  <td className="py-2.5 font-medium">${trip.totalAmount.toFixed(2)}</td>
                  <td className="py-2.5">
                    <button onClick={() => navigate('/trips')} className="btn-primary text-xs py-1 px-3">
                      Assign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
