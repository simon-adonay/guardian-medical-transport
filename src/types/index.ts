export type TripStatus =
  | 'pending'
  | 'assigned'
  | 'en_route_pickup'
  | 'at_pickup'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type DriverStatus = 'available' | 'on_trip' | 'off_duty' | 'break';
export type VehicleStatus = 'available' | 'in_service' | 'maintenance' | 'out_of_service';
export type VehicleType = 'sedan' | 'suv' | 'wheelchair_van' | 'stretcher_van' | 'ambulatory';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'disputed';
export type BrokerStatus = 'active' | 'inactive' | 'pending';

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Patient {
  id: string;
  name: string;
  dob: string;
  phone: string;
  memberId?: string;
  insuranceProvider?: string;
  mobility: 'ambulatory' | 'wheelchair' | 'stretcher' | 'bariatric';
  notes?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  licenseExpiry: string;
  status: DriverStatus;
  vehicleId?: string;
  rating: number;
  tripsCompleted: number;
  certifications: string[];
  photo?: string;
  address: Address;
  hireDate: string;
  onTimeRate: number;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  vin: string;
  type: VehicleType;
  status: VehicleStatus;
  capacity: number;
  mileage: number;
  lastService: string;
  nextService: string;
  insuranceExpiry: string;
  inspectionExpiry: string;
  lat?: number;
  lng?: number;
  color: string;
}

export interface Broker {
  id: string;
  name: string;
  code: string;
  status: BrokerStatus;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  ratePerMile: number;
  totalLoads: number;
  pendingLoads: number;
  completedLoads: number;
  revenue: number;
  logo?: string;
}

export interface Trip {
  id: string;
  brokerId: string;
  brokerName: string;
  brokerTripId: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientMobility: Patient['mobility'];
  driverId?: string;
  driverName?: string;
  vehicleId?: string;
  vehiclePlate?: string;
  status: TripStatus;
  scheduledDate: string;
  scheduledPickupTime: string;
  appointmentTime?: string;
  pickupAddress: Address;
  dropoffAddress: Address;
  distance: number;
  estimatedDuration: number;
  actualPickupTime?: string;
  actualDropoffTime?: string;
  notes?: string;
  requiresWheelchair: boolean;
  requiresStretcher: boolean;
  willCall: boolean;
  roundTrip: boolean;
  rate: number;
  mileageRate: number;
  totalAmount: number;
  priorityLevel: 'routine' | 'urgent' | 'critical';
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  brokerId: string;
  brokerName: string;
  dateIssued: string;
  dateDue: string;
  status: InvoiceStatus;
  trips: string[];
  subtotal: number;
  tax: number;
  total: number;
  paidAmount: number;
  paidDate?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  type: 'trip' | 'driver' | 'vehicle' | 'invoice' | 'broker' | 'system';
  severity: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  tripId?: string;
}

export interface DashboardStats {
  tripsToday: number;
  tripsCompleted: number;
  tripsInProgress: number;
  tripsPending: number;
  driversOnDuty: number;
  driversAvailable: number;
  vehiclesInService: number;
  revenueToday: number;
  revenueMonth: number;
  onTimeRate: number;
  cancellationRate: number;
  avgResponseTime: number;
}
