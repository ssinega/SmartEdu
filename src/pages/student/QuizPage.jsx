import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HelpCircle, ChevronRight, ChevronLeft, CheckCircle, XCircle, Timer, Award } from 'lucide-react';
import { mockQuizzes } from '../../data/mockQuiz';

const QuizPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const quiz = mockQuizzes.find(q => q.id === parseInt(id));

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

    useEffect(() => {
        if (timeLeft > 0 && !isSubmitted) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, isSubmitted]);

    if (!quiz) return <div className="p-8 text-center text-text-secondary">Quiz not found</div>;

    const currentQ = quiz.questions[currentQuestion];
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleOptionSelect = (optionIndex) => {
        setSelectedOptions({ ...selectedOptions, [currentQuestion]: optionIndex });
    };

    const handleSubmit = () => {
        setIsSubmitted(true);
    };

    const calculateScore = () => {
        let score = 0;
        quiz.questions.forEach((q, idx) => {
            if (selectedOptions[idx] === q.correctAnswer) score++;
        });
        return (score / quiz.questions.length) * 100;
    };

    if (isSubmitted) {
        const score = calculateScore();
        return (
            <div className="max-w-2xl mx-auto py-12 text-center space-y-8 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-accent-primary/10 text-accent-primary rounded-full flex items-center justify-center mx-auto">
                    <Award size={48} />
                </div>
                <div className="space-y-2">
                    <h1 className="text-4xl font-extrabold text-text-main">Quiz Results</h1>
                    <p className="text-text-secondary text-lg">You've completed {quiz.title}</p>
                </div>
                <div className="card text-6xl font-black text-accent-primary">
                    {score.toFixed(0)}%
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="card p-4">
                        <p className="text-sm text-text-secondary">Questions</p>
                        <p className="text-xl font-bold">{quiz.questions.length}</p>
                    </div>
                    <div className="card p-4">
                        <p className="text-sm text-text-secondary">Status</p>
                        <p className={`text-xl font-bold ${score >= 70 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {score >= 70 ? 'Passed' : 'Failed'}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/student')}
                    className="btn-primary w-full py-4 text-lg"
                >
                    Return to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold text-text-main">{quiz.title}</h1>
                    <p className="text-sm text-text-secondary">Question {currentQuestion + 1} of {quiz.questions.length}</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-accent-primary font-mono font-bold">
                    <Timer size={18} /> {formatTime(timeLeft)}
                </div>
            </div>

            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-accent-primary transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
                />
            </div>

            <div className="card space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-accent-primary">
                        <HelpCircle size={24} />
                        <span className="font-semibold text-lg uppercase tracking-wider">Question</span>
                    </div>
                    <p className="text-xl text-text-main leading-relaxed">
                        {currentQ.question}
                    </p>
                </div>

                <div className="space-y-3">
                    {currentQ.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleOptionSelect(idx + 1)}
                            className={`w-full flex items-center justify-between p-5 rounded-xl border transition-all ${selectedOptions[currentQuestion] === idx + 1
                                    ? 'bg-accent-primary/10 border-accent-primary text-text-main'
                                    : 'bg-slate-900 border-slate-700 text-text-secondary hover:border-slate-500 hover:text-text-main'
                                }`}
                        >
                            <span className="font-medium">{option}</span>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedOptions[currentQuestion] === idx + 1
                                    ? 'border-accent-primary bg-accent-primary'
                                    : 'border-slate-700'
                                }`}>
                                {selectedOptions[currentQuestion] === idx + 1 && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
                    <button
                        onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                        disabled={currentQuestion === 0}
                        className="flex items-center gap-2 text-text-secondary hover:text-text-main disabled:opacity-30 p-2"
                    >
                        <ChevronLeft size={20} /> Previous
                    </button>

                    {currentQuestion === quiz.questions.length - 1 ? (
                        <button
                            onClick={handleSubmit}
                            disabled={selectedOptions[currentQuestion] === undefined}
                            className="btn-primary px-8"
                        >
                            Submit Quiz
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestion(currentQuestion + 1)}
                            disabled={selectedOptions[currentQuestion] === undefined}
                            className="flex items-center gap-2 btn-primary px-6"
                        >
                            Next <ChevronRight size={20} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuizPage;
