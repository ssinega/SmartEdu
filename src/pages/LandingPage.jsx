import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, BarChart3, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background-main text-text-main">
            {/* Navbar */}
            <nav className="h-20 flex items-center justify-between px-8 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <GraduationCap className="text-accent-primary" size={32} />
                    <span className="text-2xl font-bold">SmartEdu</span>
                </div>
                <div className="flex items-center gap-8">
                    <Link to="/login" className="text-text-secondary hover:text-text-main transition-colors font-medium">Log in</Link>
                    <Link to="/register" className="btn-primary">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-24 px-8 max-w-7xl mx-auto text-center space-y-8">
                <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl">
                    Empowering Education with <span className="text-accent-primary">SmartEdu</span>
                </h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                    A modern, unified learning management system built for students, teachers, and administrators.
                    Streamline your learning journey today.
                </p>
                <div className="flex justify-center gap-6 pt-4">
                    <Link to="/register" className="btn-primary px-8 py-4 text-lg flex items-center gap-2">
                        Start Learning Now <ArrowRight size={20} />
                    </Link>
                    <Link to="/about" className="px-8 py-4 text-lg border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
                        Learn More
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <div className="space-y-4">
                        <div className="w-16 h-16 bg-blue-500/10 text-accent-primary rounded-2xl flex items-center justify-center mx-auto">
                            <BookOpen size={32} />
                        </div>
                        <h3 className="text-xl font-bold">Comprehensive Courses</h3>
                        <p className="text-text-secondary line-clamp-3">
                            Access thousands of high-quality courses across various subjects, designed by industry experts.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center mx-auto">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold">Collaborative Learning</h3>
                        <p className="text-text-secondary line-clamp-3">
                            Engage with teachers and peers through interactive assignments, quizzes, and discussion forums.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-16 h-16 bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center mx-auto">
                            <BarChart3 size={32} />
                        </div>
                        <h3 className="text-xl font-bold">Detailed Analytics</h3>
                        <p className="text-text-secondary line-clamp-3">
                            Track your progress with real-time performance metrics and personalized learning paths.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
