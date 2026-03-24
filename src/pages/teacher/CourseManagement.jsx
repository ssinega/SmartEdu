import React from 'react';
import { Edit2, Trash2, Eye, Users, Star, MoreVertical } from 'lucide-react';
import { mockCourses } from '../../data/mockCourses';

const CourseManagement = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-text-main">Managed Courses</h1>
                <p className="text-text-secondary">You have 4 active courses</p>
            </div>

            <div className="card overflow-hidden p-0">
                <table className="w-full text-left">
                    <thead className="bg-slate-900/50 border-b border-slate-700/50">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Course</th>
                            <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Students</th>
                            <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Rating</th>
                            <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                        {mockCourses.map((course) => (
                            <tr key={course.id} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <img src={course.thumbnail} className="w-12 h-12 rounded-lg object-cover" alt="" />
                                        <div>
                                            <p className="text-sm font-bold text-text-main group-hover:text-accent-primary transition-colors">{course.title}</p>
                                            <p className="text-xs text-text-secondary">Last updated 2 days ago</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5 text-sm text-text-main font-medium">
                                        <Users size={16} className="text-text-secondary" />
                                        {course.enrolledStudents}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5 text-sm text-text-main font-medium">
                                        <Star size={16} className="text-amber-400 fill-amber-400" />
                                        {course.rating}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 text-text-secondary hover:text-white hover:bg-slate-700 rounded-lg transition-all"><Edit2 size={16} /></button>
                                        <button className="p-2 text-text-secondary hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 size={16} /></button>
                                        <button className="p-2 text-text-secondary hover:text-accent-primary hover:bg-accent-primary/10 rounded-lg transition-all"><MoreVertical size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CourseManagement;
