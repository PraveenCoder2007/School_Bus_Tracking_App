export interface AuthUser {
  uid: string;
  email: string;
  name: string;
  phone?: string;
  role: 'Parent';
}

export interface Child {
  id: string;
  name: string;
  class: string;
  section: string;
  rollNo: string;
  busId: string;
  morningStopId: string;
  eveningStopId: string;
}

export interface Bus {
  id: string;
  number: string;
  driverName: string;
  driverPhone: string;
  currentLat?: number;
  currentLng?: number;
  speed?: number;
  status: 'idle' | 'on-trip' | 'maintenance';
}

export interface Stop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  order: number;
}
