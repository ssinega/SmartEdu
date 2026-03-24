import React from 'react';
import { BarChart3, TrendingUp, Calendar, Zap, LayoutDashboard, BookOpen } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';

const activityData = [
    { day: 'Mon', score: 85 },
    { day: 'Tue', score: 62 },
    { day: 'Wed', score: 90 },
    { day: 'Thu', score: 71 },
    { day: 'Fri', score: 88 },
    { day: 'Sat', score: 94 },
    { day: 'Sun', score: 82 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#f43f5e', '#06b6d4'];

const ProgressPage = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold text-text-main flex items-center gap-3">
                    <BarChart3 className="text-accent-primary" /> Learning Progress
                </h1>
                <p className="text-text-secondary">Monitor your academic growth and performance trends.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Course Completion"
                    value="68%"
                    trend="up"
                    trendValue="5"
                    icon={<Zap size={20} />}
                    color="blue"
                />
                <StatCard
                    title="Learning Streak"
                    value="12 Days"
                    trend="up"
                    trendValue="2"
                    icon={<Calendar size={20} />}
                    color="green"
                />
                <StatCard
                    title="Overall Rank"
                    value="#42"
                    trend="up"
                    trendValue="12"
                    icon={<TrendingUp size={20} />}
                    color="purple"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card space-y-6">
                    <h3 className="text-xl font-bold text-text-main">Score Distribution</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={activityData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#1e293b' }}
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                />
                                <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                                    {activityData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card space-y-6">
                    <h3 className="text-xl font-bold text-text-main">Recent Activity</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                                <div className="p-3 bg-slate-800 rounded-lg text-accent-primary">
                                    <BookOpen size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-text-main">Completed lesson: Advanced Hooks</p>
                                    <p className="text-xs text-text-secondary">2 hours ago</p>
                                </div>
                                <div className="text-xs font-bold text-emerald-500">+12XP</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressPage;
