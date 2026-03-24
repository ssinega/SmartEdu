import React from 'react';
import { Settings, Globe, Bell, Shield, Database, Save } from 'lucide-react';

const SystemSettings = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold text-text-main font-bold">System Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="col-span-1 space-y-4">
                    <div className="card p-4 flex items-center gap-3 bg-accent-primary/5 border-accent-primary/20 cursor-pointer">
                        <Globe size={20} className="text-accent-primary" />
                        <div>
                            <p className="text-sm font-bold text-text-main">General Configuration</p>
                            <p className="text-[10px] text-text-secondary">Site name, logo, global meta</p>
                        </div>
                    </div>
                    <div className="card p-4 flex items-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer">
                        <Bell size={20} className="text-text-secondary" />
                        <div>
                            <p className="text-sm font-bold text-text-main">Notifications</p>
                            <p className="text-[10px] text-text-secondary">Email templates and push alerts</p>
                        </div>
                    </div>
                    <div className="card p-4 flex items-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer">
                        <Shield size={20} className="text-text-secondary" />
                        <div>
                            <p className="text-sm font-bold text-text-main">Security & Roles</p>
                            <p className="text-[10px] text-text-secondary">Permissions and API keys</p>
                        </div>
                    </div>
                    <div className="card p-4 flex items-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer">
                        <Database size={20} className="text-text-secondary" />
                        <div>
                            <p className="text-sm font-bold text-text-main">Data Management</p>
                            <p className="text-[10px] text-text-secondary">Backups and export logs</p>
                        </div>
                    </div>
                </div>

                <div className="col-span-2 card space-y-6">
                    <h3 className="text-xl font-bold text-text-main border-b border-slate-700 pb-4">General Configuration</h3>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary">Website Title</label>
                            <input type="text" className="w-full input-field" defaultValue="SmartEdu | Education Management System" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary">Support Email</label>
                            <input type="email" className="w-full input-field" defaultValue="support@smartedu.com" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary">Default Theme</label>
                                <select className="w-full input-field">
                                    <option>Classic Dark (Default)</option>
                                    <option>Deep Navy</option>
                                    <option>Modern Hospital</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary">User Registration</label>
                                <select className="w-full input-field">
                                    <option>Enabled (Manual Review)</option>
                                    <option>Enabled (Auto)</option>
                                    <option>Disabled</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 pt-4">
                            <input type="checkbox" className="rounded bg-slate-900 border-slate-700 text-accent-primary" defaultChecked />
                            <span className="text-sm text-text-secondary">Maintain detailed system audit logs</span>
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-slate-700">
                        <button className="btn-primary flex items-center gap-2 px-8">
                            <Save size={18} /> Save Settings
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemSettings;
