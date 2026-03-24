import React, { useState } from 'react';
import { FileText, Upload, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

const AssignmentPage = () => {
    const [status, setStatus] = useState('idle'); // idle, uploading, submitted

    const assignment = {
        title: "Custom Hook Optimization",
        description: "Write a high-performance custom hook that handles complex state synchronization with localStorage. Ensure it supports SSR and race condition handling.",
        dueDate: "2024-03-01",
        points: 100
    };

    const handleUpload = () => {
        setStatus('uploading');
        setTimeout(() => setStatus('submitted'), 2000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-text-main">{assignment.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> Due {assignment.dueDate}</span>
                        <span className="flex items-center gap-1.5"><FileText size={14} /> {assignment.points} Points</span>
                    </div>
                </div>
                <div className={clsx(
                    "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider",
                    status === 'submitted' ? "bg-emerald-500/10 text-emerald-500" : "bg-orange-500/10 text-orange-500"
                )}>
                    {status === 'submitted' ? 'Submitted' : 'Pending'}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="card space-y-4">
                        <h3 className="text-lg font-bold text-text-main">Description</h3>
                        <p className="text-text-secondary leading-relaxed">
                            {assignment.description}
                        </p>
                    </div>

                    <div className="card space-y-4">
                        <h3 className="text-lg font-bold text-text-main">Submission Instructions</h3>
                        <ul className="list-disc list-inside text-text-secondary space-y-2 text-sm">
                            <li>Upload your solution in a .zip or .rar archive.</li>
                            <li>Include a README.md file with setup instructions.</li>
                            <li>Ensure all unit tests are passing before submission.</li>
                            <li>Late submissions will incur a 10% penalty per day.</li>
                        </ul>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="card space-y-6">
                        <h3 className="text-lg font-bold text-text-main">Submit Assignment</h3>
                        {status === 'submitted' ? (
                            <div className="text-center py-8 space-y-4">
                                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                                    <CheckCircle size={32} />
                                </div>
                                <div>
                                    <p className="font-bold text-text-main">Successfully Submitted!</p>
                                    <p className="text-xs text-text-secondary">March 1, 2024 at 2:34 PM</p>
                                </div>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-xs text-accent-primary hover:underline"
                                >
                                    Replace submission
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div
                                    className={clsx(
                                        "border-2 border-dashed rounded-xl p-8 text-center space-y-4 transition-colors",
                                        status === 'uploading' ? "border-accent-primary bg-accent-primary/5" : "border-slate-700 hover:border-slate-500"
                                    )}
                                >
                                    <Upload className={clsx("mx-auto transition-colors", status === 'uploading' ? "text-accent-primary" : "text-text-secondary")} size={32} />
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-text-main">
                                            {status === 'uploading' ? 'Uploading file...' : 'Drag and drop file'}
                                        </p>
                                        <p className="text-xs text-text-secondary">or click to browse from device</p>
                                    </div>
                                    <input type="file" className="hidden" />
                                </div>

                                <button
                                    onClick={handleUpload}
                                    disabled={status === 'uploading'}
                                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                                >
                                    {status === 'uploading' ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Uploading...
                                        </>
                                    ) : 'Submit Assignment'}
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                        <AlertCircle className="text-accent-primary flex-shrink-0" size={20} />
                        <p className="text-xs text-text-secondary leading-relaxed">
                            Your submission will be scanned for plagiarism. Any violations will result in an automatic failure of the assignment.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignmentPage;
