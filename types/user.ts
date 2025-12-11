export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: number;
}

export interface SavedTrail {
  id: string;
  name: string;
  date: number;
  distance: number;
  duration: number;
  points: number;
}
