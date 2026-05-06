import type {
  Driver, Vehicle, Broker, Trip, Invoice, Notification, Patient
} from '../types';

export const mockPatients: Patient[] = [
  { id: 'p1', name: 'Margaret Johnson', dob: '1942-03-15', phone: '(555) 301-1234', memberId: 'MTM-001234', insuranceProvider: 'Medicaid', mobility: 'wheelchair', notes: 'Uses power wheelchair. Needs extra time boarding.' },
  { id: 'p2', name: 'Robert Williams', dob: '1958-07-22', phone: '(555) 402-5678', memberId: 'MOD-009876', insuranceProvider: 'ModivCare', mobility: 'ambulatory' },
  { id: 'p3', name: 'Dorothy Chen', dob: '1935-11-04', phone: '(555) 503-9012', memberId: 'VEY-005543', insuranceProvider: 'Veyo', mobility: 'wheelchair', notes: 'Oxygen tank required.' },
  { id: 'p4', name: 'James Thompson', dob: '1967-01-30', phone: '(555) 604-3456', memberId: 'MTM-007890', insuranceProvider: 'Medicaid', mobility: 'ambulatory' },
  { id: 'p5', name: 'Helen Martinez', dob: '1950-05-18', phone: '(555) 705-7890', memberId: 'MOD-003321', insuranceProvider: 'ModivCare', mobility: 'stretcher', notes: 'Bariatric patient. 350 lbs.' },
  { id: 'p6', name: 'Frank Davis', dob: '1945-09-12', phone: '(555) 806-2345', memberId: 'VEY-008867', insuranceProvider: 'Veyo', mobility: 'ambulatory' },
];

export const mockDrivers: Driver[] = [
  {
    id: 'd1', name: 'Carlos Rivera', phone: '(555) 210-4567', email: 'carlos.r@guardian.com',
    licenseNumber: 'D1234567', licenseExpiry: '2026-08-15', status: 'on_trip',
    vehicleId: 'v1', rating: 4.9, tripsCompleted: 1247, onTimeRate: 97.2,
    certifications: ['CPR', 'First Aid', 'PASS', 'Wheelchair Securement'],
    address: { street: '123 Oak St', city: 'Miami', state: 'FL', zip: '33101' },
    hireDate: '2021-03-10',
  },
  {
    id: 'd2', name: 'Keisha Brown', phone: '(555) 320-5678', email: 'keisha.b@guardian.com',
    licenseNumber: 'D2345678', licenseExpiry: '2025-12-20', status: 'available',
    vehicleId: 'v2', rating: 4.8, tripsCompleted: 892, onTimeRate: 95.1,
    certifications: ['CPR', 'First Aid', 'PASS', 'Defensive Driving'],
    address: { street: '456 Pine Ave', city: 'Miami', state: 'FL', zip: '33102' },
    hireDate: '2022-01-15',
  },
  {
    id: 'd3', name: 'Marcus Johnson', phone: '(555) 430-6789', email: 'marcus.j@guardian.com',
    licenseNumber: 'D3456789', licenseExpiry: '2027-03-10', status: 'on_trip',
    vehicleId: 'v3', rating: 4.7, tripsCompleted: 634, onTimeRate: 93.8,
    certifications: ['CPR', 'First Aid', 'PASS', 'Stretcher Transport'],
    address: { street: '789 Elm Blvd', city: 'Hialeah', state: 'FL', zip: '33010' },
    hireDate: '2022-06-20',
  },
  {
    id: 'd4', name: 'Sandra Lopez', phone: '(555) 540-7890', email: 'sandra.l@guardian.com',
    licenseNumber: 'D4567890', licenseExpiry: '2026-05-25', status: 'available',
    vehicleId: 'v4', rating: 4.6, tripsCompleted: 418, onTimeRate: 91.5,
    certifications: ['CPR', 'First Aid', 'PASS'],
    address: { street: '321 Maple Dr', city: 'Homestead', state: 'FL', zip: '33030' },
    hireDate: '2023-02-08',
  },
  {
    id: 'd5', name: 'Derek Wilson', phone: '(555) 650-8901', email: 'derek.w@guardian.com',
    licenseNumber: 'D5678901', licenseExpiry: '2025-11-14', status: 'break',
    vehicleId: 'v5', rating: 4.5, tripsCompleted: 276, onTimeRate: 89.3,
    certifications: ['CPR', 'First Aid'],
    address: { street: '654 Cedar Ln', city: 'Miami Gardens', state: 'FL', zip: '33056' },
    hireDate: '2023-09-01',
  },
  {
    id: 'd6', name: 'Anita Patel', phone: '(555) 760-9012', email: 'anita.p@guardian.com',
    licenseNumber: 'D6789012', licenseExpiry: '2026-02-28', status: 'off_duty',
    rating: 4.8, tripsCompleted: 521, onTimeRate: 94.7,
    certifications: ['CPR', 'First Aid', 'PASS', 'BLS'],
    address: { street: '987 Birch Way', city: 'Coral Gables', state: 'FL', zip: '33134' },
    hireDate: '2022-11-15',
  },
];

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1', make: 'Toyota', model: 'Sienna', year: 2022, plate: 'FL-GMT-001',
    vin: '1TYDZ3DC8NS000001', type: 'wheelchair_van', status: 'in_service',
    capacity: 2, mileage: 42300, lastService: '2026-01-15', nextService: '2026-07-15',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-08-31',
    lat: 25.7617, lng: -80.1918, color: 'White',
  },
  {
    id: 'v2', make: 'Honda', model: 'Odyssey', year: 2023, plate: 'FL-GMT-002',
    vin: '5FNRL6H93NB000002', type: 'ambulatory', status: 'available',
    capacity: 4, mileage: 18700, lastService: '2026-02-20', nextService: '2026-08-20',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-09-15',
    lat: 25.7817, lng: -80.2118, color: 'Silver',
  },
  {
    id: 'v3', make: 'Ford', model: 'Transit', year: 2021, plate: 'FL-GMT-003',
    vin: '1FBAX2CM4MKA00003', type: 'stretcher_van', status: 'in_service',
    capacity: 1, mileage: 67800, lastService: '2025-12-01', nextService: '2026-06-01',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-07-20',
    lat: 25.7417, lng: -80.1618, color: 'Blue',
  },
  {
    id: 'v4', make: 'Chrysler', model: 'Pacifica', year: 2022, plate: 'FL-GMT-004',
    vin: '2C4RC1BG1NR000004', type: 'wheelchair_van', status: 'available',
    capacity: 2, mileage: 31200, lastService: '2026-03-10', nextService: '2026-09-10',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-10-05',
    lat: 25.8017, lng: -80.2318, color: 'Gray',
  },
  {
    id: 'v5', make: 'Chevrolet', model: 'Express', year: 2020, plate: 'FL-GMT-005',
    vin: '1GCWGAFP0L1000005', type: 'ambulatory', status: 'available',
    capacity: 6, mileage: 89400, lastService: '2026-01-05', nextService: '2026-07-05',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-06-30',
    lat: 25.7217, lng: -80.1418, color: 'White',
  },
  {
    id: 'v6', make: 'Ford', model: 'E-350', year: 2019, plate: 'FL-GMT-006',
    vin: '1FDFE4FN3KDA00006', type: 'stretcher_van', status: 'maintenance',
    capacity: 1, mileage: 112600, lastService: '2026-04-28', nextService: '2026-07-28',
    insuranceExpiry: '2026-12-31', inspectionExpiry: '2026-11-10',
    color: 'White',
  },
];

export const mockBrokers: Broker[] = [
  {
    id: 'b1', name: 'MTM (Medical Transportation Management)', code: 'MTM',
    status: 'active', contactName: 'Jennifer Ross', contactPhone: '(800) 123-4567',
    contactEmail: 'dispatch@mtm.com', ratePerMile: 2.85,
    totalLoads: 3420, pendingLoads: 12, completedLoads: 3408, revenue: 128450,
  },
  {
    id: 'b2', name: 'ModivCare', code: 'MOD',
    status: 'active', contactName: 'David Kim', contactPhone: '(800) 234-5678',
    contactEmail: 'provider@modivcare.com', ratePerMile: 2.70,
    totalLoads: 2180, pendingLoads: 8, completedLoads: 2172, revenue: 87320,
  },
  {
    id: 'b3', name: 'Veyo', code: 'VEY',
    status: 'active', contactName: 'Maria Santos', contactPhone: '(800) 345-6789',
    contactEmail: 'ops@veyo.com', ratePerMile: 2.60,
    totalLoads: 1640, pendingLoads: 5, completedLoads: 1635, revenue: 62180,
  },
  {
    id: 'b4', name: 'LogistiCare Solutions', code: 'LOG',
    status: 'active', contactName: 'Tom Bennett', contactPhone: '(800) 456-7890',
    contactEmail: 'provider@logisticare.com', ratePerMile: 2.75,
    totalLoads: 980, pendingLoads: 3, completedLoads: 977, revenue: 41230,
  },
  {
    id: 'b5', name: 'Southeastrans', code: 'SET',
    status: 'inactive', contactName: 'Lisa Park', contactPhone: '(800) 567-8901',
    contactEmail: 'dispatch@southeastrans.com', ratePerMile: 2.55,
    totalLoads: 420, pendingLoads: 0, completedLoads: 420, revenue: 18640,
  },
];

const today = '2026-05-06';

export const mockTrips: Trip[] = [
  {
    id: 't1', brokerId: 'b1', brokerName: 'MTM', brokerTripId: 'MTM-2026-84421',
    patientId: 'p1', patientName: 'Margaret Johnson', patientPhone: '(555) 301-1234',
    patientMobility: 'wheelchair', driverId: 'd1', driverName: 'Carlos Rivera',
    vehicleId: 'v1', vehiclePlate: 'FL-GMT-001', status: 'in_progress',
    scheduledDate: today, scheduledPickupTime: '08:00', appointmentTime: '09:00',
    pickupAddress: { street: '1200 NW 12th Ave', city: 'Miami', state: 'FL', zip: '33136' },
    dropoffAddress: { street: '1611 NW 12th Ave', city: 'Miami', state: 'FL', zip: '33125' },
    distance: 4.2, estimatedDuration: 18, actualPickupTime: '08:05',
    requiresWheelchair: true, requiresStretcher: false, willCall: false, roundTrip: true,
    rate: 35.00, mileageRate: 2.85, totalAmount: 46.97, priorityLevel: 'routine', notes: 'Power wheelchair. Ring doorbell twice.',
  },
  {
    id: 't2', brokerId: 'b2', brokerName: 'ModivCare', brokerTripId: 'MOD-2026-33119',
    patientId: 'p2', patientName: 'Robert Williams', patientPhone: '(555) 402-5678',
    patientMobility: 'ambulatory', driverId: 'd2', driverName: 'Keisha Brown',
    vehicleId: 'v2', vehiclePlate: 'FL-GMT-002', status: 'assigned',
    scheduledDate: today, scheduledPickupTime: '10:30', appointmentTime: '11:30',
    pickupAddress: { street: '8900 SW 107th Ave', city: 'Miami', state: 'FL', zip: '33176' },
    dropoffAddress: { street: '11200 SW 8th St', city: 'Miami', state: 'FL', zip: '33199' },
    distance: 7.8, estimatedDuration: 25,
    requiresWheelchair: false, requiresStretcher: false, willCall: false, roundTrip: false,
    rate: 28.00, mileageRate: 2.70, totalAmount: 49.06, priorityLevel: 'routine',
  },
  {
    id: 't3', brokerId: 'b3', brokerName: 'Veyo', brokerTripId: 'VEY-2026-17843',
    patientId: 'p3', patientName: 'Dorothy Chen', patientPhone: '(555) 503-9012',
    patientMobility: 'wheelchair', driverId: 'd3', driverName: 'Marcus Johnson',
    vehicleId: 'v3', vehiclePlate: 'FL-GMT-003', status: 'en_route_pickup',
    scheduledDate: today, scheduledPickupTime: '09:15', appointmentTime: '10:00',
    pickupAddress: { street: '3100 SW 62nd Ave', city: 'Miami', state: 'FL', zip: '33155' },
    dropoffAddress: { street: '9801 SW 40th St', city: 'Miami', state: 'FL', zip: '33165' },
    distance: 5.6, estimatedDuration: 20,
    requiresWheelchair: true, requiresStretcher: false, willCall: false, roundTrip: true,
    rate: 35.00, mileageRate: 2.60, totalAmount: 49.56, priorityLevel: 'routine', notes: 'Patient uses portable oxygen. Handle with care.',
  },
  {
    id: 't4', brokerId: 'b1', brokerName: 'MTM', brokerTripId: 'MTM-2026-84422',
    patientId: 'p4', patientName: 'James Thompson', patientPhone: '(555) 604-3456',
    patientMobility: 'ambulatory', status: 'pending',
    scheduledDate: today, scheduledPickupTime: '13:00', appointmentTime: '14:00',
    pickupAddress: { street: '14801 SW 117th Ave', city: 'Miami', state: 'FL', zip: '33186' },
    dropoffAddress: { street: '7400 SW 87th Ave', city: 'Miami', state: 'FL', zip: '33173' },
    distance: 9.3, estimatedDuration: 30,
    requiresWheelchair: false, requiresStretcher: false, willCall: true, roundTrip: false,
    rate: 28.00, mileageRate: 2.85, totalAmount: 54.50, priorityLevel: 'routine',
  },
  {
    id: 't5', brokerId: 'b2', brokerName: 'ModivCare', brokerTripId: 'MOD-2026-33120',
    patientId: 'p5', patientName: 'Helen Martinez', patientPhone: '(555) 705-7890',
    patientMobility: 'stretcher', status: 'pending',
    scheduledDate: today, scheduledPickupTime: '14:30', appointmentTime: '15:30',
    pickupAddress: { street: '2100 NE 163rd St', city: 'North Miami Beach', state: 'FL', zip: '33162' },
    dropoffAddress: { street: '1000 NW 95th St', city: 'Miami', state: 'FL', zip: '33150' },
    distance: 12.4, estimatedDuration: 40,
    requiresWheelchair: false, requiresStretcher: true, willCall: false, roundTrip: false,
    rate: 55.00, mileageRate: 2.70, totalAmount: 88.48, priorityLevel: 'urgent', notes: 'Bariatric patient 350 lbs. Need two attendants.',
  },
  {
    id: 't6', brokerId: 'b4', brokerName: 'LogistiCare', brokerTripId: 'LOG-2026-10033',
    patientId: 'p6', patientName: 'Frank Davis', patientPhone: '(555) 806-2345',
    patientMobility: 'ambulatory', driverId: 'd4', driverName: 'Sandra Lopez',
    vehicleId: 'v4', vehiclePlate: 'FL-GMT-004', status: 'completed',
    scheduledDate: today, scheduledPickupTime: '07:00', appointmentTime: '08:00',
    pickupAddress: { street: '5800 Red Road', city: 'South Miami', state: 'FL', zip: '33143' },
    dropoffAddress: { street: '1395 NW 167th St', city: 'Miami Gardens', state: 'FL', zip: '33169' },
    distance: 18.7, estimatedDuration: 45, actualPickupTime: '07:02', actualDropoffTime: '07:51',
    requiresWheelchair: false, requiresStretcher: false, willCall: false, roundTrip: false,
    rate: 28.00, mileageRate: 2.75, totalAmount: 79.43, priorityLevel: 'routine',
  },
  {
    id: 't7', brokerId: 'b3', brokerName: 'Veyo', brokerTripId: 'VEY-2026-17844',
    patientId: 'p1', patientName: 'Margaret Johnson', patientPhone: '(555) 301-1234',
    patientMobility: 'wheelchair', status: 'pending',
    scheduledDate: '2026-05-07', scheduledPickupTime: '09:00', appointmentTime: '10:00',
    pickupAddress: { street: '1611 NW 12th Ave', city: 'Miami', state: 'FL', zip: '33125' },
    dropoffAddress: { street: '1200 NW 12th Ave', city: 'Miami', state: 'FL', zip: '33136' },
    distance: 4.2, estimatedDuration: 18,
    requiresWheelchair: true, requiresStretcher: false, willCall: false, roundTrip: false,
    rate: 35.00, mileageRate: 2.60, totalAmount: 45.92, priorityLevel: 'routine',
  },
  {
    id: 't8', brokerId: 'b1', brokerName: 'MTM', brokerTripId: 'MTM-2026-84423',
    patientId: 'p2', patientName: 'Robert Williams', patientPhone: '(555) 402-5678',
    patientMobility: 'ambulatory', status: 'cancelled',
    scheduledDate: today, scheduledPickupTime: '11:00', appointmentTime: '12:00',
    pickupAddress: { street: '200 W Flagler St', city: 'Miami', state: 'FL', zip: '33130' },
    dropoffAddress: { street: '3100 SW 62nd Ave', city: 'Miami', state: 'FL', zip: '33155' },
    distance: 6.1, estimatedDuration: 22,
    requiresWheelchair: false, requiresStretcher: false, willCall: false, roundTrip: false,
    rate: 28.00, mileageRate: 2.85, totalAmount: 45.39, priorityLevel: 'routine', notes: 'Patient cancelled appointment.',
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv1', invoiceNumber: 'GMT-2026-0423', brokerId: 'b1', brokerName: 'MTM',
    dateIssued: '2026-04-30', dateDue: '2026-05-30', status: 'sent',
    trips: ['t1', 't6'], subtotal: 126.40, tax: 0, total: 126.40, paidAmount: 0,
  },
  {
    id: 'inv2', invoiceNumber: 'GMT-2026-0422', brokerId: 'b2', brokerName: 'ModivCare',
    dateIssued: '2026-04-28', dateDue: '2026-05-28', status: 'paid',
    trips: ['t2'], subtotal: 49.06, tax: 0, total: 49.06, paidAmount: 49.06, paidDate: '2026-05-02',
  },
  {
    id: 'inv3', invoiceNumber: 'GMT-2026-0421', brokerId: 'b3', brokerName: 'Veyo',
    dateIssued: '2026-04-25', dateDue: '2026-05-25', status: 'overdue',
    trips: ['t3'], subtotal: 49.56, tax: 0, total: 49.56, paidAmount: 0,
  },
  {
    id: 'inv4', invoiceNumber: 'GMT-2026-0420', brokerId: 'b1', brokerName: 'MTM',
    dateIssued: '2026-04-15', dateDue: '2026-05-15', status: 'paid',
    trips: [], subtotal: 892.30, tax: 0, total: 892.30, paidAmount: 892.30, paidDate: '2026-04-29',
  },
  {
    id: 'inv5', invoiceNumber: 'GMT-2026-0419', brokerId: 'b4', brokerName: 'LogistiCare',
    dateIssued: '2026-04-10', dateDue: '2026-05-10', status: 'paid',
    trips: [], subtotal: 237.80, tax: 0, total: 237.80, paidAmount: 237.80, paidDate: '2026-04-22',
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'trip', severity: 'warning', title: 'Unassigned Trip', message: 'Trip MOD-2026-33120 for Helen Martinez needs a driver (stretcher required).', timestamp: '2026-05-06T07:30:00', read: false, tripId: 't5' },
  { id: 'n2', type: 'vehicle', severity: 'warning', title: 'Vehicle Due for Service', message: 'FL-GMT-005 is due for service in 3 days.', timestamp: '2026-05-06T07:00:00', read: false },
  { id: 'n3', type: 'invoice', severity: 'error', title: 'Overdue Invoice', message: 'Invoice GMT-2026-0421 to Veyo is 11 days overdue ($49.56).', timestamp: '2026-05-06T06:00:00', read: false },
  { id: 'n4', type: 'driver', severity: 'warning', title: 'License Expiring Soon', message: "Derek Wilson's license expires in 6 months (Nov 2025).\ Consider renewal scheduling.", timestamp: '2026-05-06T06:00:00', read: true },
  { id: 'n5', type: 'trip', severity: 'success', title: 'Trip Completed', message: 'Frank Davis trip LOG-2026-10033 completed on time.', timestamp: '2026-05-06T07:53:00', read: true, tripId: 't6' },
  { id: 'n6', type: 'broker', severity: 'info', title: 'New Loads Available', message: 'MTM has 12 new loads available for pickup.', timestamp: '2026-05-06T05:00:00', read: false },
];

export const revenueChartData = [
  { month: 'Nov', revenue: 28400, trips: 312 },
  { month: 'Dec', revenue: 31200, trips: 344 },
  { month: 'Jan', revenue: 29800, trips: 328 },
  { month: 'Feb', revenue: 33600, trips: 370 },
  { month: 'Mar', revenue: 36200, trips: 399 },
  { month: 'Apr', revenue: 38900, trips: 428 },
];

export const tripsByBrokerData = [
  { name: 'MTM', value: 3420, color: '#2563eb' },
  { name: 'ModivCare', value: 2180, color: '#0f766e' },
  { name: 'Veyo', value: 1640, color: '#7c3aed' },
  { name: 'LogistiCare', value: 980, color: '#d97706' },
  { name: 'Other', value: 420, color: '#6b7280' },
];

export const weeklyTripsData = [
  { day: 'Mon', completed: 42, cancelled: 3 },
  { day: 'Tue', completed: 51, cancelled: 2 },
  { day: 'Wed', completed: 48, cancelled: 4 },
  { day: 'Thu', completed: 55, cancelled: 1 },
  { day: 'Fri', completed: 61, cancelled: 3 },
  { day: 'Sat', completed: 38, cancelled: 2 },
  { day: 'Sun', completed: 29, cancelled: 1 },
];
