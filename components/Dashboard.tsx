
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { TrendingUp, Users, FileText, DollarSign, Clock } from 'lucide-react';

const data = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
];

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Workspace</h1>
        <p className="text-slate-500 text-sm">Welcome back, Sarah</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          title="Active Clients" 
          value="42" 
          sub="+3 this month" 
          icon={Users} 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="Revenue" 
          value="$12,450" 
          sub="MTD Performance" 
          icon={DollarSign} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Pending Reviews" 
          value="12" 
          sub="3 urgent" 
          icon={Clock} 
          color="bg-amber-500" 
        />
        <StatCard 
          title="Docs Scanned" 
          value="158" 
          sub="Saved 4.2h" 
          icon={FileText} 
          color="bg-slate-700" 
        />
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            Revenue vs Expenses
          </h3>
          <select className="text-xs bg-slate-50 border-none rounded-lg p-1 text-slate-500 outline-none">
            <option>Last 6 months</option>
            <option>Last year</option>
          </select>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} 
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
              <Area type="monotone" dataKey="expenses" stroke="#94a3b8" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-5 rounded-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-semibold mb-1">Tax Season Pro Tip</h4>
          <p className="text-slate-400 text-xs leading-relaxed">
            Don't forget to review Section 179 deductions for small business clients before the Q2 deadline. 
          </p>
          <button className="mt-3 text-xs bg-white text-slate-900 font-bold px-4 py-2 rounded-full">
            Read Guide
          </button>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 opacity-20 blur-3xl -mr-10 -mt-10"></div>
      </div>
    </div>
  );
};

export default Dashboard;
