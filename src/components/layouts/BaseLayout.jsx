import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { clsx } from 'clsx';
import { useLocation } from 'react-router-dom';

const BaseLayout = ({ children, role, user, onLogout }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();

    // Extract page title from path
    const getPageTitle = (pathname) => {
        const parts = pathname.split('/').filter(Boolean);
        if (parts.length <= 1) return 'Dashboard';
        return parts[parts.length - 1].replace(/-/g, ' ');
    };

    return (
        <div className="min-h-screen bg-background-main flex">
            <Sidebar
                role={role}
                isOpen={isSidebarOpen}
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />

            <main className={clsx(
                "flex-1 flex flex-col transition-all duration-300",
                isSidebarOpen ? "ml-64" : "ml-20"
            )}>
                <Navbar
                    title={getPageTitle(location.pathname)}
                    user={user}
                    onLogout={onLogout}
                />

                <div className="p-8 flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default BaseLayout;
