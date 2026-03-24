import React from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Trophy, BarChart3 } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import CourseCard from '../../components/course/CourseCard';
import { mockCourses } from '../../data/mockCourses';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

const chartData = [
    { name: 'Mon', hours: 2 },
    { name: 'Tue', hours: 4 },
    { name: 'Wed', hours: 3 },
    { name: 'Thu', hours: 7 },
    { name: 'Fri', hours: 5 },
    { name: 'Sat', hours: 8 },
    { name: 'Sun', hours: 4 },
];

const StudentDashboard = () => {
    const enrolledCourses = mockCourses.filter(c => c.progress !== undefined);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Enrolled"
                    value="5"
                    icon={<Book size={20} />}
                    trend="up"
                    trendValue="12"
                    color="blue"
                />
                <StatCard
                    title="Lessons Completed"
                    value="24"
                    icon={<CheckCircle size={20} />}
                    trend="up"
                    trendValue="8"
                    color="green"
                />
                <StatCard
                    title="Quiz Avg Score"
                    value="88%"
                    icon={<Trophy size={20} />}
                    trend="down"
                    trendValue="3"
                    color="orange"
                />
                <StatCard
                    title="Learning Hours"
                    value="128h"
                    icon={<BarChart3 size={20} />}
                    trend="up"
                    trendValue="15"
                    color="purple"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-text-main">Weekly Study Progress</h3>
                        <select className="bg-slate-900 border-slate-700 text-sm rounded-lg px-3 py-1 text-text-secondary outline-none border">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#e5e7eb' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="hours"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorHours)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card space-y-6">
                    <h3 className="text-lg font-bold text-text-main">Course Performance</h3>
                    <div className="space-y-6">
                        {enrolledCourses.slice(0, 3).map(course => (
                            <div key={course.id} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-text-main font-medium">{course.title}</span>
                                    <span className="text-accent-primary">{course.progress}%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-700 rounded-full">
                                    <div
                                        className="h-full bg-accent-primary rounded-full"
                                        style={{ width: `${course.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-text-main">Continue Learning</h3>
                    <Link to="/student/courses" className="text-sm text-accent-primary hover:underline font-medium">View All Courses</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enrolledCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
