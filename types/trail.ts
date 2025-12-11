export interface TrailPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  altitude?: number;
  speed?: number;
}

export interface Waypoint {
  id: string;
  latitude: number;
  longitude: number;
  name: string;
  notes?: string;
  photo?: string;
  timestamp: number;
}

export interface Trail {
  id: string;
  name: string;
  points: TrailPoint[];
  startTime: number;
  endTime?: number;
  distance: number;
  duration: number;
}

export interface TrailStats {
  distance: number;
  duration: number;
  elevation: number;
  speed: number;
  estimatedReturnTime: number;
}
