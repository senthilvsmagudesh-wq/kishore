
import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { INITIAL_BINS } from '../data/binData';
import { BinStatus } from '../types';
import { AlertCircle, Trash2, MapPin } from 'lucide-react';

const MapView: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [bins, setBins] = useState<BinStatus[]>(INITIAL_BINS);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([13.0475, 80.2315], 13);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;
    
    // Clear existing markers if any
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add bin markers
    bins.forEach(bin => {
      const color = bin.fillLevel > 85 ? '#ef4444' : bin.fillLevel > 60 ? '#f59e0b' : '#10b981';
      
      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div style="
            background-color: ${color};
            width: 32px;
            height: 32px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid white;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          ">
            <div style="transform: rotate(45deg); color: white;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
      });

      const marker = L.marker([bin.lat, bin.lng], { icon: customIcon }).addTo(map);
      
      const popupContent = `
        <div style="min-width: 150px; font-family: 'Inter', sans-serif;">
          <p style="margin: 0; font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">${bin.id}</p>
          <h4 style="margin: 4px 0; font-size: 14px; font-weight: 700; color: #1e293b;">${bin.location}</h4>
          <div style="margin-top: 8px; display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: 12px; font-weight: 600; color: #64748b;">Fill Level:</span>
            <span style="font-size: 14px; font-weight: 800; color: ${color};">${Math.round(bin.fillLevel)}%</span>
          </div>
          <div style="margin-top: 4px; height: 6px; width: 100%; background: #f1f5f9; border-radius: 3px; overflow: hidden;">
            <div style="height: 100%; width: ${bin.fillLevel}%; background: ${color}; transition: width 0.3s ease;"></div>
          </div>
          <p style="margin: 8px 0 0; font-size: 11px; color: #94a3b8;">${bin.type} Waste Bin</p>
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    return () => {
      // Cleanup is handled by ref consistency, but map will re-render if bins change
    };
  }, [bins]);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Geospatial Bin Map</h2>
          <p className="text-slate-500">Global positioning and status of all smart waste management units.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-semibold text-slate-600">Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-xs font-semibold text-slate-600">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <span className="text-xs font-semibold text-slate-600">Critical</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 min-h-[500px] bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden relative">
        <div ref={mapContainerRef} className="w-full h-full z-10" />
        
        {/* Map Overlay Stats */}
        <div className="absolute bottom-6 left-6 z-[1000] space-y-3 pointer-events-none">
          <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl text-white shadow-xl pointer-events-auto border border-white/10 w-48">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <MapPin size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Map Focus</span>
            </div>
            <p className="text-sm font-medium">Chennai Smart District</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Active Bins</span>
                <span className="font-bold">24</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
