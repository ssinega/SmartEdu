import React, { useState } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import CourseCard from '../../components/course/CourseCard';
import { mockCourses } from '../../data/mockCourses';

const BrowseCourses = () => {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const categories = ['All', 'React', 'Frontend', 'Architecture', 'Design'];

    const filteredCourses = mockCourses.filter(course =>
        course.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || course.title.includes(category))
    );

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-text-main flex items-center gap-3">
                        <BookOpen className="text-accent-primary" /> Browse Courses
                    </h1>
                    <p className="text-text-secondary">Explore our library of premium educational content.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-accent-primary/50 text-sm w-full md:w-64"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="p-2 border border-slate-700 rounded-lg text-text-secondary hover:bg-slate-800 transition-colors">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${category === cat
                                ? 'bg-accent-primary text-white shadow-lg'
                                : 'bg-slate-800 text-text-secondary hover:bg-slate-700 hover:text-text-main'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCourses.length > 0 ? (
                    filteredCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center space-y-4">
                        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto text-text-secondary">
                            <Search size={32} />
                        </div>
                        <p className="text-text-secondary font-medium">No courses found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BrowseCourses;
