import React from 'react';
import { GraduationCap } from 'lucide-react';
import CourseCard from '../../components/course/CourseCard';
import { mockCourses } from '../../data/mockCourses';

const MyCourses = () => {
    const enrolledCourses = mockCourses.filter(c => c.progress !== undefined);

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold text-text-main flex items-center gap-3">
                    <GraduationCap className="text-accent-primary" /> My Learning
                </h1>
                <p className="text-text-secondary">Pick up where you left off in your enrolled courses.</p>
            </div>

            {enrolledCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enrolledCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <div className="card py-20 text-center space-y-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto text-text-secondary">
                        <GraduationCap size={32} />
                    </div>
                    <p className="text-text-secondary max-w-sm mx-auto">
                        You haven't enrolled in any courses yet. Start your journey by browsing our catalog.
                    </p>
                    <a href="/student/browse" className="btn-primary inline-block">Browse Courses</a>
                </div>
            )}
        </div>
    );
};

export default MyCourses;
