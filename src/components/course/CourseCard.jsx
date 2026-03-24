import React from 'react';
import { Clock, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, variant = "grid" }) => {
    const isEnrolled = course.progress !== undefined;

    return (
        <div className="card group hover:scale-[1.02] transition-all duration-300 overflow-hidden p-0">
            <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
            />
            <div className="p-5 space-y-4">
                <div className="space-y-1">
                    <h3 className="text-lg font-bold text-text-main line-clamp-1 group-hover:text-accent-primary transition-colors">
                        {course.title}
                    </h3>
                    <p className="text-sm text-text-secondary">By {course.instructor}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span className="flex items-center gap-1">
                        <Star className="text-amber-400" size={14} />
                        {course.rating}
                    </span>
                    <span className="flex items-center gap-1">
                        <Users size={14} />
                        {course.enrolledStudents}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {course.lessons.length} Lessons
                    </span>
                </div>

                {isEnrolled && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="text-text-secondary">Progress</span>
                            <span className="text-accent-primary font-medium">{course.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-accent-primary transition-all duration-500"
                                style={{ width: `${course.progress}%` }}
                            />
                        </div>
                    </div>
                )}

                <Link
                    to={`/student/course/${course.id}`}
                    className="w-full inline-block text-center btn-primary"
                >
                    {isEnrolled ? "Continue Learning" : "View Details"}
                </Link>
            </div>
        </div>
    );
};

export default CourseCard;
