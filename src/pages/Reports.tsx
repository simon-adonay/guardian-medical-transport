import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { Download, TrendingUp, TrendingDown, DollarSign, Clock, Star } from 'lucide-react';
import { revenueChartData, tripsByBrokerData, weeklyTripsData, mockDrivers, mockTrips } from '../data/mockData';

const onTimeData = [
  { month: 'Nov', rate: 93.1 },
  { month: 'Dec', rate: 94.2 },
  { month: 'Jan', rate: 92.8 },
  { month: 'Feb', rate: 95.0 },
  { month: 'Mar', rate: 95.4 },
  { month: 'Apr', rate: 96.1 },
];

const tripTypeData = [
  { name: 'Ambulatory', value: 4820, color: '#2563eb' },
  { name: 'Wheelchair', value: 2840, color: '#7c3aed' },
  { name: 'Stretcher', value: 560, color: '#dc2626' },
];

const driverPerformanceData = mockDrivers.map(d => ({
  name: d.name.split(' ')[0],
  trips: d.tripsCompleted,
  rating: d.rating,
  onTime: d.onTimeRate,
}));

const monthlyMileageData = [
  { month: 'Nov', miles: 8420 },
  { month: 'Dec', miles: 9100 },
  { month: 'Jan', miles: 8750 },
  { month: 'Feb', miles: 9840 },
  { month: 'Mar', miles: 10620 },
  { month: 'Apr', miles: 11380 },
];

function KpiTile({ label, value, change, positive, icon }: {
  label: string; value: string; change: string; positive: boolean; icon: React.ReactNode;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${positive ? 'text-green-600' : 'text-red-500'}`}>
            {positive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {change}
          </div>
        </div>
        <div className="p-3 bg-blue-50 rounded-xl">{icon}</div>
      </div>
    </div>
  );
}

export default function Reports() {
  const totalRevenue = revenueChartData.reduce((s, r) => s + r.revenue, 0);
  const totalTrips = revenueChartData.reduce((s, r) => s + r.trips, 0);
  const avgRevPerTrip = totalRevenue / totalTrips;

  return (
    <div className="space-y-6">
      {/* Period selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1">
          {['This Week', 'This Month', 'Last 6 Months', 'This Year'].map(p => (
            <button
              key={p}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                p === 'Last 6 Months' ? 'bg-blue-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <button className="btn-secondary gap-2 text-sm">
          <Download className="w-4 h-4" /> Export PDF Report
        </button>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiTile
          label="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(1)}k`}
          change="+12% vs last period"
          positive={true}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
        />
        <KpiTile
          label="Trips Completed"
          value={totalTrips.toLocaleString()}
          change="+8.4% vs last period"
          positive={true}
          icon={<TrendingUp className="w-5 h-5 text-blue-600" />}
        />
        <KpiTile
          label="Avg Revenue/Trip"
          value={`$${avgRevPerTrip.toFixed(2)}`}
          change="+3.2% vs last period"
          positive={true}
          icon={<Star className="w-5 h-5 text-blue-600" />}
        />
        <KpiTile
          label="On-Time Rate"
          value="95.4%"
          change="+2.1% vs last period"
          positive={true}
          icon={<Clock className="w-5 h-5 text-blue-600" />}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={2}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">On-Time Performance</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={onTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis domain={[88, 100]} tick={{ fontSize: 12 }} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v: number) => [`${v}%`, 'On-Time Rate']} />
              <Line type="monotone" dataKey="rate" stroke="#0f766e" strokeWidth={2} dot={{ fill: '#0f766e', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Trips by Type</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={tripTypeData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={70}
              >
                {tripTypeData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Trips']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {tripTypeData.map(t => (
              <div key={t.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
                  {t.name}
                </span>
                <span className="font-medium">{t.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Trips by Broker</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={tripsByBrokerData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={70}
              >
                {tripsByBrokerData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Trips']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {tripsByBrokerData.map(b => (
              <div key={b.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: b.color }} />
                  {b.name}
                </span>
                <span className="font-medium">{b.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Monthly Mileage</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyMileageData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Miles']} />
              <Bar dataKey="miles" fill="#7c3aed" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Driver Performance */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Driver Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left pb-3 font-medium text-gray-500">Driver</th>
                <th className="text-right pb-3 font-medium text-gray-500">Trips</th>
                <th className="text-right pb-3 font-medium text-gray-500">On-Time %</th>
                <th className="text-right pb-3 font-medium text-gray-500">Rating</th>
                <th className="text-right pb-3 font-medium text-gray-500">Est. Revenue</th>
                <th className="pb-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockDrivers.map(d => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">
                        {d.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium">{d.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right font-medium">{d.tripsCompleted.toLocaleString()}</td>
                  <td className="py-3 text-right">
                    <span className={`font-medium ${d.onTimeRate >= 95 ? 'text-green-600' : d.onTimeRate >= 90 ? 'text-yellow-600' : 'text-red-500'}`}>
                      {d.onTimeRate}%
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <span className="flex items-center justify-end gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      {d.rating}
                    </span>
                  </td>
                  <td className="py-3 text-right font-medium">${(d.tripsCompleted * 42).toLocaleString()}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${d.onTimeRate}%` }} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weekly breakdown */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Weekly Trip Breakdown</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyTripsData} barSize={22}>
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
    </div>
  );
}
