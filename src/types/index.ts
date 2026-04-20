export interface Section {
  id: string;
  name: string;
  density: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface QueueItem {
  id: string;
  name: string;
  type: 'food' | 'washroom' | 'entry';
  waitTime: number;
}

export interface Gate {
  id: string;
  name: string;
  congestion: number; // percentage
  status: 'open' | 'closed';
  estimatedWait: number; // minutes
}

export interface Alert {
  id: number;
  text: string;
  type: 'info' | 'warning';
  timestamp: string;
}

export interface SmartPath {
  id: string;
  destination: string;
  routeText: string;
  estimatedTime: number;
  viaGate: string;
}
