import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    GraduationCap,
    Settings,
    Users,
    BarChart3,
    CheckSquare,
    FileText,
    PlusCircle,
    Menu,
    ChevronLeft
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Sidebar = ({ role, isOpen, toggleSidebar }) => {
    const links = {
        student: [
            { name: 'Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
            { name: 'Browse Courses', path: '/student/browse', icon: <BookOpen size={20} /> },
            { name: 'My Courses', path: '/student/courses', icon: <GraduationCap size={20} /> },
            { name: 'Progress', path: '/student/progress', icon: <BarChart3 size={20} /> },
        ],
        teacher: [
            { name: 'Dashboard', path: '/teacher', icon: <LayoutDashboard size={20} /> },
            { name: 'My Courses', path: '/teacher/courses', icon: <GraduationCap size={20} /> },
            { name: 'Create Course', path: '/teacher/create', icon: <PlusCircle size={20} /> },
            { name: 'Performance', path: '/teacher/performance', icon: <BarChart3 size={20} /> },
        ],
        admin: [
            { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
            { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
            { name: 'Courses', path: '/admin/courses', icon: <BookOpen size={20} /> },
            { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 size={20} /> },
        ]
    };

    const navLinks = links[role] || [];

    return (
        <aside className={twMerge(
            "fixed left-0 top-0 h-screen bg-secondary border-r border-slate-700/50 transition-all duration-300 z-50",
            isOpen ? "w-64" : "w-20"
        )}>
            <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
                <h1 className={twMerge(
                    "font-bold text-accent-primary transition-opacity duration-300",
                    isOpen ? "opacity-100 text-xl" : "opacity-0 w-0 overflow-hidden"
                )}>
                    SmartEdu
                </h1>
                <button
                    onClick={toggleSidebar}
                    className="p-1 hover:bg-slate-700 rounded-lg text-text-secondary hover:text-text-main"
                >
                    {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                </button>
            </div>

            <nav className="mt-6 px-3 space-y-2">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => twMerge(
                            "flex items-center gap-4 px-3 py-3 rounded-lg transition-all duration-200",
                            isActive
                                ? "bg-accent-primary text-white"
                                : "text-text-secondary hover:bg-slate-800 hover:text-text-main"
                        )}
                    >
                        <span className="flex-shrink-0">{link.icon}</span>
                        <span className={twMerge(
                            "transition-all duration-300 whitespace-nowrap",
                            isOpen ? "opacity-100 block" : "opacity-0 hidden"
                        )}>
                            {link.name}
                        </span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
