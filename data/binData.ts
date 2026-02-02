
import { BinStatus, WasteCategory } from '../types';

export const INITIAL_BINS: BinStatus[] = [
  { id: 'BIN-001', location: 'City Center Mall', fillLevel: 45, type: WasteCategory.RECYCLABLE, lastUpdated: '2m ago', temperature: 24, lat: 13.0827, lng: 80.2707 },
  { id: 'BIN-002', location: 'Central Park North', fillLevel: 82, type: WasteCategory.ORGANIC, lastUpdated: '5m ago', temperature: 26, lat: 13.0475, lng: 80.2315 },
  { id: 'BIN-003', location: 'Main Street Metro', fillLevel: 12, type: WasteCategory.NON_RECYCLABLE, lastUpdated: '1m ago', temperature: 22, lat: 13.0694, lng: 80.2524 },
  { id: 'BIN-004', location: 'Apollo Hospital', fillLevel: 95, type: WasteCategory.HAZARDOUS, lastUpdated: '10s ago', temperature: 28, lat: 13.0658, lng: 80.2483 },
  { id: 'BIN-005', location: 'Market Square', fillLevel: 30, type: WasteCategory.ORGANIC, lastUpdated: '15m ago', temperature: 25, lat: 13.0368, lng: 80.2676 },
  { id: 'BIN-006', location: 'University Library', fillLevel: 60, type: WasteCategory.RECYCLABLE, lastUpdated: '4m ago', temperature: 23, lat: 13.0067, lng: 80.2206 },
];
