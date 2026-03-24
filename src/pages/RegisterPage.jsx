import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, User, Mail, Lock, Building, BookOpen, Briefcase, Users, Hash, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const RegisterPage = () => {
    const [role, setRole] = useState('student');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        // Student fields
        collegeName: '',
        department: '',
        year: '',
        // Teacher fields
        designation: '',
        classesHandling: '',
        subjectsName: '',
        // Admin fields
        username: '',
    });

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate registration - just log in with the selected role
        login(role);
        navigate(`/${role}`);
    };

    const renderRoleFields = () => {
        switch (role) {
            case 'student':
                return (
                    <>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Building size={14} /> College Name
                            </label>
                            <input
                                type="text" name="collegeName" required
                                className="w-full input-field" placeholder="University of Technology"
                                value={formData.collegeName} onChange={handleInputChange}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <BookOpen size={14} /> Department
                                </label>
                                <input
                                    type="text" name="department" required
                                    className="w-full input-field" placeholder="Computer Science"
                                    value={formData.department} onChange={handleInputChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <Hash size={14} /> Year
                                </label>
                                <input
                                    type="text" name="year" required
                                    className="w-full input-field" placeholder="3rd Year"
                                    value={formData.year} onChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </>
                );
            case 'teacher':
                return (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <BookOpen size={14} /> Department
                                </label>
                                <input
                                    type="text" name="department" required
                                    className="w-full input-field" placeholder="Physics"
                                    value={formData.department} onChange={handleInputChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <Briefcase size={14} /> Designation
                                </label>
                                <input
                                    type="text" name="designation" required
                                    className="w-full input-field" placeholder="Senior Professor"
                                    value={formData.designation} onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Users size={14} /> Classes Handling
                            </label>
                            <input
                                type="text" name="classesHandling" required
                                className="w-full input-field" placeholder="B.Sc 1st Year, M.Sc 2nd Year"
                                value={formData.classesHandling} onChange={handleInputChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <BookOpen size={14} /> Subjects Name
                            </label>
                            <input
                                type="text" name="subjectsName" required
                                className="w-full input-field" placeholder="Thermodynamics, Quantum Mechanics"
                                value={formData.subjectsName} onChange={handleInputChange}
                            />
                        </div>
                    </>
                );
            case 'admin':
                return (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <User size={14} /> Username
                                </label>
                                <input
                                    type="text" name="username" required
                                    className="w-full input-field" placeholder="admin_core"
                                    value={formData.username} onChange={handleInputChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                    <Briefcase size={14} /> Designation
                                </label>
                                <input
                                    type="text" name="designation" required
                                    className="w-full input-field" placeholder="System Administrator"
                                    value={formData.designation} onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Building size={14} /> Choice of Department
                            </label>
                            <select
                                name="department" className="w-full input-field"
                                value={formData.department} onChange={handleInputChange}
                            >
                                <option value="">Select Department</option>
                                <option value="IT">IT Support</option>
                                <option value="HR">Human Resources</option>
                                <option value="Academic">Academic Office</option>
                                <option value="Finance">Finance</option>
                            </select>
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-background-main flex items-center justify-center p-6 py-12">
            <div className="card w-full max-w-2xl space-y-8 animate-in fade-in zoom-in-95 duration-500">
                <div className="text-center space-y-2">
                    <Link to="/" className="inline-flex items-center gap-2 text-accent-primary mb-4">
                        <GraduationCap size={40} />
                        <span className="text-3xl font-bold text-text-main">SmartEdu</span>
                    </Link>
                    <h2 className="text-2xl font-bold text-text-main">Create Account</h2>
                    <p className="text-text-secondary">Join our community and start your journey.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <label className="text-sm font-bold text-text-secondary uppercase tracking-wider block text-center">I am a</label>
                        <div className="flex bg-slate-900 p-1 rounded-xl">
                            {['student', 'teacher', 'admin'].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r)}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${role === r
                                        ? 'bg-accent-primary text-white shadow-lg'
                                        : 'text-text-secondary hover:text-text-main'
                                        }`}
                                >
                                    {r.charAt(0).toUpperCase() + r.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <User size={14} /> Full Name
                            </label>
                            <input
                                type="text" name="name" required
                                className="w-full input-field" placeholder="John Doe"
                                value={formData.name} onChange={handleInputChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Mail size={14} /> Email Address
                            </label>
                            <input
                                type="email" name="email" required
                                className="w-full input-field" placeholder="john@example.com"
                                value={formData.email} onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-6 bg-slate-900/40 p-6 rounded-2xl border border-slate-700/50">
                        <h4 className="text-xs font-bold text-accent-primary uppercase tracking-widest border-b border-slate-700/50 pb-2">
                            {role} Details
                        </h4>
                        <div className="space-y-4">
                            {renderRoleFields()}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                            <Lock size={14} /> Password
                        </label>
                        <input
                            type="password" name="password" required
                            className="w-full input-field" placeholder="••••••••"
                            value={formData.password} onChange={handleInputChange}
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center gap-2 group text-lg">
                            Register Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <Link to="/login" className="w-full py-2 text-center text-sm text-text-secondary hover:text-text-main flex items-center justify-center gap-2">
                            <ArrowLeft size={14} /> Already have an account? Log in
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;
