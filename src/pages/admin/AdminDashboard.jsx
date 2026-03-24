import React from 'react';
import { Users, BookOpen, CreditCard, Activity, ArrowUp, ArrowDown } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';

const growthData = [
    { name: 'Week 1', users: 400, enrollments: 240 },
    { name: 'Week 2', users: 700, enrollments: 450 },
    { name: 'Week 3', users: 900, enrollments: 680 },
    { name: 'Week 4', users: 1250, enrollments: 980 },
];

const AdminDashboard = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-text-main">Admin Overview</h1>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg border border-emerald-500/20 text-xs font-bold uppercase">
                    <Activity size={14} /> System Online
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Users" value="1,250" icon={<Users size={20} />} trend="up" trendValue="15" color="blue" />
                <StatCard title="Active Courses" value="45" icon={<BookOpen size={20} />} trend="up" trendValue="8" color="green" />
                <StatCard title="Monthly Revenue" value="$12,850" icon={<CreditCard size={20} />} trend="up" trendValue="24" color="purple" />
                <StatCard title="Server Load" value="24%" icon={<Activity size={20} />} trend="down" trendValue="4" color="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card space-y-6">
                    <h3 className="text-xl font-bold text-text-main">System Growth</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={growthData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                                <Area type="monotone" dataKey="users" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                                <Area type="monotone" dataKey="enrollments" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card space-y-6">
                    <h3 className="text-xl font-bold text-text-main">Recent Logs</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="flex items-start gap-3 py-3 border-b border-slate-700 last:border-0">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-1.5" />
                                <div className="flex-1 space-y-0.5">
                                    <p className="text-sm font-medium text-text-main">New user registration: Sarah Chen</p>
                                    <p className="text-[10px] text-text-secondary uppercase">2 minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
