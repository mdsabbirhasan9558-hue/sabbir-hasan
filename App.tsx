
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ScanLine, 
  MessageSquareText, 
  Settings,
  Bell,
  Search
} from 'lucide-react';
import { Tab } from './types';
import Dashboard from './components/Dashboard';
import ClientList from './components/ClientList';
import DocScanner from './components/DocScanner';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD: return <Dashboard />;
      case Tab.CLIENTS: return <ClientList />;
      case Tab.SCANNER: return <DocScanner />;
      case Tab.AI_ADVISOR: return <AIAssistant />;
      case Tab.SETTINGS: return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
          <Settings className="w-16 h-16 mb-4 opacity-20" />
          <p className="font-medium">Settings menu coming soon</p>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-50 relative flex flex-col">
      {/* Top Header */}
      <div className="px-6 py-5 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <span className="font-black text-xl text-slate-900 tracking-tight">AccounTech</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-indigo-600 relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden">
            <img src="https://picsum.photos/seed/accountant/100/100" alt="Avatar" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-6 pt-6 overflow-y-auto no-scrollbar">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 py-4 flex justify-between items-center z-50">
        <NavButton 
          active={activeTab === Tab.DASHBOARD} 
          onClick={() => setActiveTab(Tab.DASHBOARD)} 
          icon={LayoutDashboard} 
          label="Home"
        />
        <NavButton 
          active={activeTab === Tab.CLIENTS} 
          onClick={() => setActiveTab(Tab.CLIENTS)} 
          icon={Users} 
          label="Clients"
        />
        <div className="relative -mt-12">
          <button 
            onClick={() => setActiveTab(Tab.SCANNER)}
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
              activeTab === Tab.SCANNER 
                ? 'bg-slate-900 text-white scale-110 shadow-slate-400' 
                : 'bg-indigo-600 text-white shadow-indigo-200'
            }`}
          >
            <ScanLine className="w-7 h-7" />
          </button>
        </div>
        <NavButton 
          active={activeTab === Tab.AI_ADVISOR} 
          onClick={() => setActiveTab(Tab.AI_ADVISOR)} 
          icon={MessageSquareText} 
          label="Advisor"
        />
        <NavButton 
          active={activeTab === Tab.SETTINGS} 
          onClick={() => setActiveTab(Tab.SETTINGS)} 
          icon={Settings} 
          label="Menu"
        />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon: Icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-indigo-600' : 'text-slate-400'}`}
  >
    <Icon className={`w-6 h-6 ${active ? 'fill-indigo-50/50' : ''}`} />
    <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
  </button>
);

export default App;
