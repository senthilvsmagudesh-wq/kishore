
import React, { useState, useEffect } from 'react';
import { Trash2, AlertCircle, Signal, Battery, Thermometer } from 'lucide-react';
import { BinStatus } from '../types';
import { INITIAL_BINS } from '../data/binData';

const Monitoring: React.FC = () => {
  const [bins, setBins] = useState<BinStatus[]>(INITIAL_BINS);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBins(prev => prev.map(bin => ({
        ...bin,
        fillLevel: Math.min(100, Math.max(0, bin.fillLevel + (Math.random() > 0.5 ? 1 : -0.5))),
        lastUpdated: 'Just now'
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getProgressColor = (level: number) => {
    if (level > 85) return 'bg-rose-500';
    if (level > 60) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">IoT Bin Network</h2>
          <p className="text-slate-500">Real-time fill level data from smart sensors (Ultrasonic/IoT).</p>
        </div>
        <div className="flex gap-2">
           <span className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase bg-white px-3 py-1 rounded-full border border-slate-100">
             <Signal size={12} className="text-emerald-500" /> Live Data
           </span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bins.map((bin) => (
          <div key={bin.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:ring-2 hover:ring-emerald-500/20 transition-all">
            <div className="p-5 border-b border-slate-50 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{bin.id}</span>
                <h4 className="font-bold text-slate-800">{bin.location}</h4>
              </div>
              <div className={`p-2 rounded-lg ${bin.fillLevel > 85 ? 'bg-rose-50 text-rose-500 animate-pulse' : 'bg-slate-50 text-slate-400'}`}>
                {bin.fillLevel > 85 ? <AlertCircle size={20} /> : <Trash2 size={20} />}
              </div>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-end mb-1">
                <span className="text-xs font-bold text-slate-500 uppercase">Fill Level</span>
                <span className={`text-lg font-black ${bin.fillLevel > 85 ? 'text-rose-600' : 'text-slate-700'}`}>
                  {Math.round(bin.fillLevel)}%
                </span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${getProgressColor(bin.fillLevel)}`} 
                  style={{ width: `${bin.fillLevel}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <Thermometer size={14} className="text-slate-400 mb-1" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Temp</span>
                  <span className="text-xs font-bold text-slate-700">{bin.temperature}°C</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <Battery size={14} className="text-slate-400 mb-1" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Battery</span>
                  <span className="text-xs font-bold text-slate-700">88%</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <Signal size={14} className="text-slate-400 mb-1" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Signal</span>
                  <span className="text-xs font-bold text-slate-700">Excellent</span>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-slate-50/50 flex justify-between items-center">
              <span className="text-xs font-medium text-slate-400">Updated {bin.lastUpdated}</span>
              <button className={`text-xs font-bold uppercase tracking-tight ${bin.fillLevel > 85 ? 'text-rose-600 underline' : 'text-emerald-600'}`}>
                {bin.fillLevel > 85 ? 'Dispatch Collection' : 'Details'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Monitoring;
