
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIClassifier from './components/AIClassifier';
import Monitoring from './components/Monitoring';
import MapView from './components/MapView';
import ProjectDetails from './components/ProjectDetails';
// Fixed: Added missing BarChart3 import from lucide-react
import { Bell, Search, Settings, User, Menu, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'classifier': return <AIClassifier />;
      case 'map': return <MapView />;
      case 'monitoring': return <Monitoring />;
      case 'project': return <ProjectDetails />;
      case 'analytics': return (
        <div className="flex items-center justify-center h-full text-slate-400 p-8 text-center">
          <div>
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 size={32} />
            </div>
            <p className="text-lg font-bold text-slate-600">Detailed Analytics & Reports</p>
            <p className="text-sm text-slate-400 mt-1">Module coming soon to your smart city district.</p>
          </div>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <main className="flex-1 lg:ml-64 p-4 sm:p-8 h-screen flex flex-col overflow-hidden">
        {/* Responsive Header */}
        <header className="flex justify-between items-center mb-6 sm:mb-10 shrink-0 gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 shadow-sm"
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:relative sm:block sm:w-64 xl:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search bins or reports..." 
                className="w-full bg-white border border-slate-200 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 mr-2 sm:mr-0">
              <button className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                <Bell size={18} />
              </button>
              <button className="hidden sm:block p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                <Settings size={18} />
              </button>
            </div>
            
            <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
            
            <button className="flex items-center gap-2 sm:gap-3 bg-white border border-slate-200 pr-3 sm:pr-4 pl-1.5 py-1.5 rounded-2xl hover:bg-slate-50 transition-colors shadow-sm max-w-[140px] sm:max-w-none overflow-hidden">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <User size={18} />
              </div>
              <div className="text-left hidden xs:block">
                <p className="text-[10px] sm:text-xs font-bold text-slate-900 truncate">Admin Panel</p>
                <p className="text-[8px] sm:text-[10px] text-slate-500 font-medium truncate uppercase tracking-tighter">Smart District</p>
              </div>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto animate-in fade-in duration-700 pb-12 sm:pb-0">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
