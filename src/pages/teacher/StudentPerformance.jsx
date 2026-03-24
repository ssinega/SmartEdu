import React from 'react';
import { Search, Filter, Download, User, ArrowUpRight } from 'lucide-react';

const students = [
    { id: 1, name: "Alice Cooper", email: "alice@example.com", progress: 85, avgScore: 92, lastActive: "2 hours ago" },
    { id: 2, name: "Bob Martin", email: "bob@example.com", progress: 42, avgScore: 78, lastActive: "5 hours ago" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", progress: 100, avgScore: 95, lastActive: "1 day ago" },
    { id: 4, name: "David Wilson", email: "david@example.com", progress: 15, avgScore: 65, lastActive: "3 days ago" },
];

const StudentPerformance = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-text-main">Student Performance</h1>
                    <p className="text-text-secondary">Track progress across all your courses.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2 border border-slate-700 rounded-lg text-text-secondary hover:bg-slate-800"><Download size={20} /></button>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                        <input type="text" placeholder="Search students..." className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm outline-none focus:ring-1 focus:ring-accent-primary" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {students.map((student) => (
                    <div key={student.id} className="card group hover:border-accent-primary/50 transition-all flex flex-col md:flex-row items-center gap-6">
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-accent-primary">
                            <User size={24} />
                        </div>
                        <div className="flex-1 space-y-1 text-center md:text-left">
                            <h3 className="font-bold text-text-main">{student.name}</h3>
                            <p className="text-xs text-text-secondary">{student.email}</p>
                        </div>

                        <div className="w-full md:w-64 space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-text-secondary font-medium">Course Progress</span>
                                <span className="text-text-main font-bold">{student.progress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-accent-primary rounded-full" style={{ width: `${student.progress}%` }} />
                            </div>
                        </div>

                        <div className="flex gap-12 text-center">
                            <div>
                                <p className="text-[10px] uppercase font-bold text-text-secondary mb-1">Avg Score</p>
                                <p className="font-bold text-emerald-500">{student.avgScore}%</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-text-secondary mb-1">Last Active</p>
                                <p className="font-bold text-text-main whitespace-nowrap">{student.lastActive}</p>
                            </div>
                        </div>

                        <button className="p-2 text-text-secondary hover:text-accent-primary group-hover:bg-accent-primary/10 rounded-lg">
                            <ArrowUpRight size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentPerformance;
