import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, FileText, HelpCircle, Download, Clock, Star, Users, ArrowLeft } from 'lucide-react';
import { mockCourses } from '../../data/mockCourses';

const CourseDetails = () => {
    const { id } = useParams();
    const course = mockCourses.find(c => c.id === parseInt(id));
    const [activeLesson, setActiveLesson] = useState(course?.lessons[0]);

    if (!course) return <div className="p-8 text-center">Course not found</div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center gap-4">
                <Link to="/student/browse" className="p-2 hover:bg-slate-800 rounded-lg text-text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <h1 className="text-2xl font-bold text-text-main">{course.title}</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Video Player Placeholder */}
                    <div className="aspect-video bg-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center overflow-hidden relative group">
                        <img
                            src={course.thumbnail}
                            alt="Video Overlay"
                            className="absolute inset-0 w-full h-full object-cover opacity-20"
                        />
                        <div className="z-10 text-center space-y-4">
                            <PlayCircle size={64} className="text-accent-primary mx-auto cursor-pointer hover:scale-110 transition-transform" />
                            <p className="text-text-secondary font-medium">Currently Playing: {activeLesson.title}</p>
                        </div>
                    </div>

                    <div className="card space-y-4">
                        <h2 className="text-xl font-bold text-text-main">About this course</h2>
                        <p className="text-text-secondary leading-relaxed">
                            {course.description}
                        </p>
                        <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-700/50">
                            <div className="text-center space-y-1">
                                <p className="text-sm text-text-secondary">Rating</p>
                                <p className="font-bold flex items-center justify-center gap-1">
                                    <Star className="text-amber-400" size={16} /> {course.rating}
                                </p>
                            </div>
                            <div className="text-center space-y-1">
                                <p className="text-sm text-text-secondary">Students</p>
                                <p className="font-bold flex items-center justify-center gap-1">
                                    <Users size={16} /> {course.enrolledStudents}
                                </p>
                            </div>
                            <div className="text-center space-y-1">
                                <p className="text-sm text-text-secondary">Duration</p>
                                <p className="font-bold flex items-center justify-center gap-1">
                                    <Clock size={16} /> 6.5 Hours
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="card @container">
                        <h3 className="text-lg font-bold text-text-main mb-6">Course Content</h3>
                        <div className="space-y-2">
                            {course.lessons.map((lesson, index) => (
                                <button
                                    key={lesson.id}
                                    onClick={() => setActiveLesson(lesson)}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all border ${activeLesson.id === lesson.id
                                            ? 'bg-accent-primary/10 border-accent-primary text-accent-primary'
                                            : 'border-transparent hover:bg-slate-800 text-text-secondary hover:text-text-main'
                                        }`}
                                >
                                    <span className="text-xs font-bold w-6">{index + 1}</span>
                                    <div className="flex-1 text-left">
                                        <p className="text-sm font-medium line-clamp-1">{lesson.title}</p>
                                        <p className="text-xs opacity-70">{lesson.duration}</p>
                                    </div>
                                    {lesson.completed ? (
                                        <CheckCircle size={18} className="text-emerald-500" />
                                    ) : (
                                        <PlayCircle size={18} className="opacity-40" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="card space-y-4">
                        <h3 className="text-lg font-bold text-text-main">Resources</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-3 bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <FileText className="text-accent-primary" size={20} />
                                    <span className="text-sm font-medium">Lecture Notes.pdf</span>
                                </div>
                                <Download size={18} className="text-text-secondary group-hover:text-text-main" />
                            </button>
                            {course.quizzes.length > 0 && (
                                <Link to="/student/quiz/201" className="w-full flex items-center justify-between p-3 bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <HelpCircle className="text-orange-400" size={20} />
                                        <span className="text-sm font-medium">Final Quiz</span>
                                    </div>
                                    <ArrowLeft size={18} className="rotate-180 text-text-secondary group-hover:text-text-main" />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
