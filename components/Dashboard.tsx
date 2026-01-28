
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Lead, Deal, CRMTask } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  Briefcase, 
  TrendingUp, 
  CheckCircle,
  Mail,
  MousePointer2
} from 'lucide-react';

interface DashboardProps {
  leads: Lead[];
  deals: Deal[];
  tasks: CRMTask[];
}

const Dashboard: React.FC<DashboardProps> = ({ leads, deals, tasks }) => {
  const totalRevenue = deals.filter(d => d.stage === 'Won').reduce((acc, curr) => acc + curr.value, 0);
  const activeDeals = deals.filter(d => d.stage !== 'Won' && d.stage !== 'Lost').length;
  
  const lineData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 500 },
    { name: 'Thu', value: 450 },
    { name: 'Fri', value: 700 },
    { name: 'Sat', value: 650 },
    { name: 'Sun', value: 800 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#111827]">Overview</h2>
          <p className="text-sm text-[#6B7280]">Welcome back, Deepak. Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 border border-[#E5E7EB] text-sm font-medium rounded-md bg-white hover:bg-[#F9FAFB] transition-colors">
            Last 7 days
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Leads" value={leads.length} change="+12%" up icon={<Users />} />
        <StatCard label="Active Deals" value={activeDeals} change="+2" up icon={<Briefcase />} />
        <StatCard label="Revenue" value={`$${(totalRevenue / 1000).toFixed(1)}k`} change="-3%" icon={<TrendingUp />} />
        <StatCard label="Tasks" value={tasks.length} change="stable" icon={<CheckCircle />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B7280] mb-6">Performance Activity</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', padding: '8px' }}
                  labelStyle={{ fontWeight: '600', marginBottom: '4px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#2563EB" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B7280]">Campaign Metrics</h3>
          <div className="space-y-4">
            <MetricRow label="Email Sent" value="2.4k" icon={<Mail className="w-4 h-4" />} />
            <MetricRow label="Clicks" value="482" icon={<MousePointer2 className="w-4 h-4" />} />
            <MetricRow label="Open Rate" value="38.5%" icon={<Mail className="w-4 h-4" />} />
          </div>
          <div className="pt-6 border-t border-[#E5E7EB]">
            <div className="bg-[#F9FAFB] rounded-lg p-4 text-center">
              <p className="text-xs text-[#6B7280] font-medium mb-1 uppercase tracking-widest">Lead Conversion</p>
              <p className="text-2xl font-bold text-[#111827]">24.8%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, change, up, icon }: any) => (
  <div className="bg-white border border-[#E5E7EB] p-5 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all hover:border-[#D1D5DB]">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-[#F3F4F6] text-[#6B7280] rounded-md">
        {React.cloneElement(icon, { size: 18 })}
      </div>
      <div className={`flex items-center text-xs font-medium ${change === 'stable' ? 'text-[#6B7280]' : up ? 'text-green-600' : 'text-red-600'}`}>
        {change}
        {change !== 'stable' && (up ? <ArrowUpRight size={14} className="ml-0.5" /> : <ArrowDownRight size={14} className="ml-0.5" />)}
      </div>
    </div>
    <div>
      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">{label}</p>
      <h4 className="text-2xl font-bold tracking-tight text-[#111827] mt-1">{value}</h4>
    </div>
  </div>
);

const MetricRow = ({ label, value, icon }: any) => (
  <div className="flex items-center justify-between py-2">
    <div className="flex items-center gap-3 text-[#6B7280]">
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
    <span className="text-sm font-bold text-[#111827]">{value}</span>
  </div>
);

export default Dashboard;
