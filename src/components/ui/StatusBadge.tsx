import type { TripStatus, DriverStatus, VehicleStatus, InvoiceStatus, BrokerStatus } from '../../types';

type AnyStatus = TripStatus | DriverStatus | VehicleStatus | InvoiceStatus | BrokerStatus;

const config: Record<string, { label: string; classes: string }> = {
  // Trip
  pending: { label: 'Pending', classes: 'bg-yellow-100 text-yellow-800' },
  assigned: { label: 'Assigned', classes: 'bg-blue-100 text-blue-800' },
  en_route_pickup: { label: 'En Route', classes: 'bg-indigo-100 text-indigo-800' },
  at_pickup: { label: 'At Pickup', classes: 'bg-purple-100 text-purple-800' },
  in_progress: { label: 'In Progress', classes: 'bg-teal-100 text-teal-800' },
  completed: { label: 'Completed', classes: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', classes: 'bg-gray-100 text-gray-600' },
  no_show: { label: 'No Show', classes: 'bg-red-100 text-red-700' },
  // Driver
  available: { label: 'Available', classes: 'bg-green-100 text-green-800' },
  on_trip: { label: 'On Trip', classes: 'bg-blue-100 text-blue-800' },
  off_duty: { label: 'Off Duty', classes: 'bg-gray-100 text-gray-600' },
  break: { label: 'On Break', classes: 'bg-orange-100 text-orange-700' },
  // Vehicle
  in_service: { label: 'In Service', classes: 'bg-blue-100 text-blue-800' },
  maintenance: { label: 'Maintenance', classes: 'bg-orange-100 text-orange-700' },
  out_of_service: { label: 'Out of Service', classes: 'bg-red-100 text-red-700' },
  // Invoice
  draft: { label: 'Draft', classes: 'bg-gray-100 text-gray-600' },
  sent: { label: 'Sent', classes: 'bg-blue-100 text-blue-800' },
  paid: { label: 'Paid', classes: 'bg-green-100 text-green-800' },
  overdue: { label: 'Overdue', classes: 'bg-red-100 text-red-700' },
  disputed: { label: 'Disputed', classes: 'bg-orange-100 text-orange-700' },
  // Broker
  active: { label: 'Active', classes: 'bg-green-100 text-green-800' },
  inactive: { label: 'Inactive', classes: 'bg-gray-100 text-gray-600' },
};

export default function StatusBadge({ status }: { status: AnyStatus }) {
  const c = config[status] ?? { label: status, classes: 'bg-gray-100 text-gray-600' };
  return (
    <span className={`badge ${c.classes}`}>
      {c.label}
    </span>
  );
}
