import React, { useState } from 'react';
import { Plus, Video, FileText, HelpCircle, Save, ArrowRight, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const CreateCourse = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-text-main">Create New Course</h1>
                <div className="flex items-center gap-2 text-sm text-text-secondary font-medium">
                    <span className={step >= 1 ? "text-accent-primary" : ""}>General</span>
                    <ArrowRight size={14} />
                    <span className={step >= 2 ? "text-accent-primary" : ""}>Curriculum</span>
                    <ArrowRight size={14} />
                    <span className={step >= 3 ? "text-accent-primary" : ""}>Review</span>
                </div>
            </div>

            <div className="card space-y-8">
                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-text-main underline decoration-accent-primary underline-offset-8">Course Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-secondary">Course Title</label>
                                    <input type="text" placeholder="e.g. Master Web Development" className="w-full input-field" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-secondary">Category</label>
                                    <select className="w-full input-field">
                                        <option>Development</option>
                                        <option>Design</option>
                                        <option>Business</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary">Description</label>
                                <textarea rows={4} placeholder="Describe what students will learn..." className="w-full input-field resize-none"></textarea>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-text-main">Course Thumbnail</h3>
                            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center space-y-4 hover:border-accent-primary transition-colors cursor-pointer group">
                                <ImageIcon className="mx-auto text-text-secondary group-hover:text-accent-primary" size={48} />
                                <p className="text-sm text-text-secondary">Drag and drop or click to upload</p>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-xl font-bold text-text-main">Curriculum Builder</h3>
                        <div className="space-y-4">
                            {[1, 2].map((i) => (
                                <div key={i} className="p-4 bg-slate-900 rounded-xl border border-slate-700 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-xs font-bold font-mono">0{i}</div>
                                            <input type="text" placeholder={`Lesson ${i} Title`} className="bg-transparent border-none outline-none font-bold text-text-main min-w-[200px]" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 text-text-secondary hover:text-accent-primary"><Video size={18} /></button>
                                            <button className="p-2 text-text-secondary hover:text-accent-primary"><FileText size={18} /></button>
                                            <button className="p-2 text-text-secondary hover:text-accent-primary"><HelpCircle size={18} /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button className="w-full py-4 border-2 border-dashed border-slate-700 rounded-xl text-text-secondary hover:border-accent-primary hover:text-accent-primary flex items-center justify-center gap-2 font-bold transition-all">
                                <Plus size={20} /> Add New Lesson
                            </button>
                        </div>
                    </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
                    <button
                        onClick={() => setStep(Math.max(1, step - 1))}
                        disabled={step === 1}
                        className="flex items-center gap-2 text-text-secondary hover:text-text-main disabled:opacity-0"
                    >
                        <ArrowLeft size={18} /> Back
                    </button>

                    {step < 3 ? (
                        <button
                            onClick={() => setStep(step + 1)}
                            className="btn-primary px-8 flex items-center gap-2"
                        >
                            Next Step <ArrowRight size={18} />
                        </button>
                    ) : (
                        <button className="btn-primary px-10 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 border-none">
                            <Save size={18} /> Publish Course
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreateCourse;
