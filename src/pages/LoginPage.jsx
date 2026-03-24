import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(role)) {
            navigate(`/${role}`);
        }
    };

    return (
        <div className="min-h-screen bg-background-main flex items-center justify-center p-6">
            <div className="card w-full max-w-md space-y-8">
                <div className="text-center space-y-2">
                    <Link to="/" className="inline-flex items-center gap-2 text-accent-primary mb-4">
                        <GraduationCap size={40} />
                        <span className="text-3xl font-bold text-text-main">SmartEdu</span>
                    </Link>
                    <h2 className="text-2xl font-bold text-text-main">Welcome Back</h2>
                    <p className="text-text-secondary">Please enter your details to sign in.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex bg-slate-900 p-1 rounded-lg">
                        {['student', 'teacher', 'admin'].map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRole(r)}
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === r
                                    ? 'bg-slate-800 text-accent-primary shadow-sm'
                                    : 'text-text-secondary hover:text-text-main'
                                    }`}
                            >
                                {r.charAt(0).toUpperCase() + r.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Mail size={14} /> Email Address
                            </label>
                            <input
                                type="email"
                                className="w-full input-field"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                                <Lock size={14} /> Password
                            </label>
                            <input
                                type="password"
                                className="w-full input-field"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 text-text-secondary cursor-pointer">
                            <input type="checkbox" className="rounded bg-slate-900 border-slate-700 text-accent-primary focus:ring-accent-primary" />
                            Remember me
                        </label>
                        <a href="#" className="text-accent-primary hover:underline font-medium">Forgot password?</a>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 flex items-center justify-center gap-2 group">
                        Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <p className="text-center text-sm text-text-secondary">
                    Don't have an account? <Link to="/register" className="text-accent-primary hover:underline font-medium">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
