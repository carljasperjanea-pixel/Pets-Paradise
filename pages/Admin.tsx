import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Calendar, Activity, DollarSign, Lock, PawPrint } from 'lucide-react';
import { AdminStat } from '../types';

const data = [
  { name: 'Jan', services: 12 },
  { name: 'Feb', services: 19 },
  { name: 'Mar', services: 15 },
  { name: 'Apr', services: 22 },
  { name: 'May', services: 28 },
  { name: 'Jun', services: 34 },
];

const mockBookings = [
  { id: 101, pet: "Max", owner: "Elena Santos", service: "Premium Tribute", status: "Pending", date: "2023-10-24" },
  { id: 102, pet: "Luna", owner: "Marco Reyes", service: "Standard Memorial", status: "Completed", date: "2023-10-23" },
  { id: 103, pet: "Tweety", owner: "Anna Lim", service: "Basic Aftercare", status: "Confirmed", date: "2023-10-23" },
  { id: 104, pet: "Bantay", owner: "Jose Cruz", service: "Burial", status: "Pending", date: "2023-10-25" },
];

const StatCard: React.FC<{ stat: AdminStat }> = ({ stat }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex items-center">
    <div className="p-3 rounded-full bg-brand-bg text-brand-primary mr-4">
      {stat.icon}
    </div>
    <div>
      <p className="text-xs text-stone-500 uppercase tracking-wider">{stat.label}</p>
      <p className="text-2xl font-serif font-semibold text-brand-dark">{stat.value}</p>
    </div>
  </div>
);

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'paradise') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  const stats: AdminStat[] = [
    { label: "Total Services", value: "142", icon: <Activity size={24} /> },
    { label: "Pending Requests", value: "3", icon: <Calendar size={24} /> },
    { label: "Revenue (Oct)", value: "₱128k", icon: <DollarSign size={24} /> },
    { label: "Active Clients", value: "8", icon: <Users size={24} /> },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center p-6">
        <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-xl border-t-4 border-brand-primary">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-mauve/10 rounded-full mb-4">
              <Lock className="w-8 h-8 text-brand-mauve" />
            </div>
            <h1 className="font-serif text-3xl text-brand-dark">Staff Portal</h1>
            <p className="text-stone-500 mt-2">Please log in to access records.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-brand-primary bg-stone-50"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-brand-primary bg-stone-50"
                placeholder="paradise"
              />
            </div>
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button type="submit" className="w-full bg-brand-primary text-white py-3 rounded-lg hover:bg-brand-dark transition font-medium">
              Secure Login
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-stone-100 text-center">
            <p className="text-xs text-stone-400 uppercase tracking-widest mb-2">Demo Credentials</p>
            <p className="text-sm text-stone-600 font-mono bg-stone-100 inline-block px-3 py-1 rounded">User: admin | Pass: paradise</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="font-serif text-3xl text-brand-dark flex items-center gap-2">
              <PawPrint className="text-brand-primary opacity-50" /> 
              Admin Dashboard
            </h1>
            <p className="text-stone-500 text-sm">Welcome back, Administrator.</p>
          </div>
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="bg-white border border-stone-200 px-4 py-2 rounded text-sm hover:bg-stone-100 text-brand-dark"
          >
            Log Out
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => <StatCard key={idx} stat={stat} />)}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-stone-100">
            <h2 className="font-serif text-xl mb-6 text-brand-dark">Service Trends (6 Months)</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888'}} />
                  <Tooltip 
                    cursor={{fill: '#F9F7F2'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="services" fill="#8D7B68" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent List */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
            <h2 className="font-serif text-xl mb-6 text-brand-dark">Recent Bookings</h2>
            <div className="space-y-4">
              {mockBookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between p-3 hover:bg-stone-50 rounded-lg transition border-b border-stone-50 last:border-0">
                  <div>
                    <p className="font-semibold text-sm text-brand-dark">{b.pet} <span className="text-stone-400 font-normal">({b.owner})</span></p>
                    <p className="text-xs text-stone-500">{b.service}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    b.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                    b.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-center text-sm text-brand-primary hover:underline">View All Records</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admin;