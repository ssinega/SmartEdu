import React from 'react';
import { Bell, LogOut, User } from 'lucide-react';

const Navbar = ({ title, user, onLogout }) => {
    return (
        <header className="h-16 bg-background-main/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-40 flex items-center justify-between px-6">
            <h2 className="text-xl font-semibold text-text-main capitalize">
                {title}
            </h2>

            <div className="flex items-center gap-6">
                <button className="text-text-secondary hover:text-accent-primary transition-colors">
                    <Bell size={20} />
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-slate-700/50">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-text-main">{user?.name}</p>
                        <p className="text-xs text-text-secondary capitalize">{user?.role}</p>
                    </div>
                    <img
                        src={user?.avatar}
                        alt="Avatar"
                        className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800"
                    />
                    <button
                        onClick={onLogout}
                        className="p-2 text-text-secondary hover:text-red-400 transition-colors"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
