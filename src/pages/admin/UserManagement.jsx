import React from 'react';
import { Search, MoreHorizontal, UserPlus, Shield, User, Mail, Calendar } from 'lucide-react';

const users = [
    { id: 1, name: "Dr. Robert Smith", email: "robert@educore.com", role: "Teacher", status: "Active", date: "Jan 12, 2024" },
    { id: 2, name: "Emma Watson", email: "emma@student.com", role: "Student", status: "Active", date: "Feb 05, 2024" },
    { id: 3, name: "Admin Core", email: "admin@educore.com", role: "Admin", status: "Active", date: "Dec 01, 2023" },
    { id: 4, name: "Mark Zuck", email: "mark@dev.com", role: "Student", status: "Suspended", date: "Feb 18, 2024" },
];

const UserManagement = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <h1 className="text-3xl font-bold text-text-main">User Management</h1>
                <button className="btn-primary flex items-center gap-2">
                    <UserPlus size={18} /> Add New User
                </button>
            </div>

            <div className="card overflow-hidden p-0">
                <div className="p-6 border-b border-slate-700/50 flex flex-col md:flex-row justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                        <input type="text" placeholder="Search by name or email..." className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm w-full outline-none focus:ring-1 focus:ring-accent-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                        <select className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-text-secondary outline-none">
                            <option>All Roles</option>
                            <option>Teacher</option>
                            <option>Student</option>
                            <option>Admin</option>
                        </select>
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-slate-900/30 text-xs font-bold text-text-secondary uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Joined</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4 text-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent-primary border border-slate-700">
                                            <User size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-text-main">{user.name}</p>
                                            <p className="text-xs text-text-secondary">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm font-medium">
                                    {user.role}
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${user.status === 'Active'
                                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                            : 'bg-red-500/10 text-red-500 border-red-500/20'
                                        }`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary">
                                    {user.date}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-text-secondary hover:text-white p-2 hover:bg-slate-700 rounded-lg">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
