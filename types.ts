
import React from 'react';

export enum WasteCategory {
  ORGANIC = 'Organic',
  RECYCLABLE = 'Recyclable',
  NON_RECYCLABLE = 'Non-Recyclable',
  HAZARDOUS = 'Hazardous'
}

export interface BinStatus {
  id: string;
  location: string;
  fillLevel: number; // 0 to 100
  type: WasteCategory;
  lastUpdated: string;
  temperature?: number;
  lat: number;
  lng: number;
}

export interface ClassificationResult {
  category: WasteCategory;
  material: string;
  confidence: number;
  advice: string;
}

export interface NavItem {
  label: string;
  id: string;
  icon: React.ReactNode;
}
