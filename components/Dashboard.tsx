
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Trash2, Recycle, AlertTriangle, CloudRain } from 'lucide-react';

const data = [
  { name: 'Organic', value: 400, color: '#10b981' },
  { name: 'Recyclable', value: 300, color: '#3b82f6' },
  { name: 'Non-Recyclable', value: 200, color: '#64748b' },
  { name: 'Hazardous', value: 50, color: '#ef4444' },
];

const weeklyData = [
  { day: 'Mon', amount: 120 },
  { day: 'Tue', amount: 150 },
  { day: 'Wed', amount: 180 },
  { day: 'Thu', amount: 140 },
  { day: 'Fri', amount: 210 },
  { day: 'Sat', amount: 250 },
  { day: 'Sun', amount: 190 },
];

const StatCard: React.FC<{ title: string, value: string, sub: string, icon: React.ReactNode, color: string }> = ({ title, value, sub, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        <p className="text-xs text-slate-400 mt-2 font-medium">{sub}</p>
      </div>
      <div className={`p-3 rounded-xl bg-${color}-50 text-${color}-600`}>
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Environmental Dashboard</h2>
        <p className="text-slate-500">Real-time overview of sustainable waste management activities.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Collected" value="1,248 kg" sub="+12% from last week" icon={<Trash2 size={24} />} color="emerald" />
        <StatCard title="Recycling Rate" value="68.4%" sub="+5% improvement" icon={<Recycle size={24} />} color="blue" />
        <StatCard title="Active Smart Bins" value="24" sub="98.2% operational" icon={<CloudRain size={24} />} color="indigo" />
        <StatCard title="Critical Alerts" value="2" sub="Response time: 14m" icon={<AlertTriangle size={24} />} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Waste Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Collection Trends (kg)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
