import React from 'react';
import { BarChart3, TrendingUp, PieChart as PieIcon, Users, ExternalLink } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

const data = [
    { name: 'React', students: 1200 },
    { name: 'Tailwind', students: 800 },
    { name: 'Javascript', students: 1500 },
    { name: 'Node.js', students: 900 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const Analytics = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-text-main">Global Analytics</h1>
                <button className="flex items-center gap-2 text-sm text-accent-primary hover:underline font-bold">
                    Export Report <ExternalLink size={16} />
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card space-y-6">
                    <h3 className="text-xl font-bold text-text-main flex items-center gap-2">
                        <BarChart3 size={20} className="text-accent-primary" /> Popular Categories
                    </h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={100} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                                <Bar dataKey="students" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card space-y-6">
                    <h3 className="text-xl font-bold text-text-main flex items-center gap-2">
                        <PieIcon size={20} className="text-emerald-500" /> User Role Distribution
                    </h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'Students', value: 85 },
                                        { name: 'Teachers', value: 12 },
                                        { name: 'Admins', value: 3 },
                                    ]}
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-8">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500" /> <span className="text-sm text-text-secondary">Students</span></div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /> <span className="text-sm text-text-secondary">Teachers</span></div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500" /> <span className="text-sm text-text-secondary">Admins</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
