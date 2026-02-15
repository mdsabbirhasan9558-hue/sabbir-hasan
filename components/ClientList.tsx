
import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, ChevronRight } from 'lucide-react';
import { Client } from '../types';

const INITIAL_CLIENTS: Client[] = [
  { id: '1', name: 'Acme Corp', status: 'Active', lastActivity: '2 hours ago', totalAssets: 1250000 },
  { id: '2', name: 'Starlight Ventures', status: 'Review', lastActivity: '1 day ago', totalAssets: 450000 },
  { id: '3', name: 'Bistro 24', status: 'Active', lastActivity: '3 days ago', totalAssets: 85000 },
  { id: '4', name: 'Green Tree LLC', status: 'Pending', lastActivity: '5 mins ago', totalAssets: 0 },
  { id: '5', name: 'Digital Nomads Inc', status: 'Active', lastActivity: '1 week ago', totalAssets: 210000 },
];

const ClientList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = INITIAL_CLIENTS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Clients</h2>
        <button className="bg-indigo-600 text-white p-2 rounded-full shadow-lg shadow-indigo-200">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input 
          type="text" 
          placeholder="Search by client or industry..."
          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-indigo-500 transition-colors"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {filteredClients.map(client => (
          <div key={client.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between active:bg-slate-50 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                {client.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">{client.name}</h4>
                <p className="text-xs text-slate-400">Last: {client.lastActivity}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                client.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                client.status === 'Review' ? 'bg-amber-100 text-amber-700' : 
                'bg-slate-100 text-slate-600'
              }`}>
                {client.status}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientList;
