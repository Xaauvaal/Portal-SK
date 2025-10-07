import { useState, FC, FormEvent } from 'react';
import type { UserAccount, QAItem } from '../../types';
import Card from '../common/Card';
import { Send, MessageSquare, Clock, User, CheckCircle, HelpCircle, Shield } from 'lucide-react';
import { STUDENT_DATA } from '../../studentData';

interface QAPageProps {
    currentUser: UserAccount;
    qaItems: QAItem[];
    onAddQuestion: (question: string) => void;
    onAnswerQuestion: (id: number, answer: string, status: 'pending' | 'completed') => void;
}

interface AskQuestionFormProps {
    question: string;
    onQuestionChange: (value: string) => void;
    onSubmit: (e: FormEvent) => void;
}

const AskQuestionForm: FC<AskQuestionFormProps> = ({ question, onQuestionChange, onSubmit }) => {
    return (
        <Card className="p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <MessageSquare className="mr-3 text-brand-primary" />
                Ajukan Pertanyaan
            </h2>
            <form onSubmit={onSubmit} className="space-y-4">
                <textarea
                    value={question}
                    onChange={(e) => onQuestionChange(e.target.value)}
                    className="w-full h-28 p-3 border border-gray-300 bg-slate-50 text-gray-900 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-primary transition"
                    placeholder="Tuliskan pertanyaan Anda di sini..."
                    required
                />
                <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-secondary text-white font-semibold rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors duration-200"
                >
                    <Send size={18} />
                    Kirim Pertanyaan
                </button>
            </form>
        </Card>
    );
};

const QACard: FC<{ item: QAItem; currentUser: UserAccount; onAnswerQuestion: (id: number, answer: string, status: 'pending' | 'completed') => void }> = ({ item, currentUser, onAnswerQuestion }) => {
    const [answerText, setAnswerText] = useState('');
    const isStudent = currentUser.role === 'student';
    const nim = item.askedBy.split('@')[0];
    const studentName = !isStudent ? (STUDENT_DATA[nim] || null) : null;

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    };

    const handleCustomAnswerSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (answerText.trim()) {
            onAnswerQuestion(item.id, answerText, 'completed');
            setAnswerText('');
        }
    };

    const handleStatusButtonClick = (status: 'pending' | 'completed') => {
        const cannedAnswer = status === 'pending'
            ? "Pertanyaan/permintaan Anda sedang diproses oleh admin."
            : "Pertanyaan/permintaan Anda telah selesai diproses. Silakan periksa kembali atau hubungi bagian administrasi jika diperlukan.";
        onAnswerQuestion(item.id, cannedAnswer, status);
    };

    return (
        <Card className="p-6 flex flex-col h-full">
            <div className="flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <p className="text-gray-800 font-medium">{item.question}</p>
                    {item.status === 'completed' ? (
                         <span className="flex-shrink-0 ml-4 px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                            Selesai
                        </span>
                    ) : item.status === 'pending' ? (
                         <span className="flex-shrink-0 ml-4 px-3 py-1 text-xs font-semibold text-orange-800 bg-orange-100 rounded-full">
                            Belum Selesai
                        </span>
                    ) : (
                        <span className="flex-shrink-0 ml-4 px-3 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">
                            Menunggu Jawaban
                        </span>
                    )}
                </div>

                <div className="flex items-center text-sm text-gray-500 mb-4 flex-wrap gap-x-4 gap-y-1">
                    <div className="flex items-center">
                        <User size={14} className="mr-2" />
                        <span>
                            Ditanyakan oleh NIM {nim}
                            {!isStudent && studentName && <span className="font-semibold text-gray-700 ml-1">({studentName})</span>}
                        </span>
                    </div>
                    <div className="flex items-center">
                        <Clock size={14} className="mr-2" />
                        <span>{formatDate(item.askedAt)}</span>
                    </div>
                </div>

                {item.status !== 'unanswered' && item.answer ? (
                    <div className="border-t pt-4 mt-4">
                        <div className="bg-brand-light p-4 rounded-lg">
                            <p className="text-gray-800">{item.answer}</p>
                            <div className="flex items-center text-sm text-gray-500 mt-3">
                                <Shield size={14} className="mr-2 text-brand-secondary" />
                                <span>Dijawab oleh {item.answeredBy}</span>
                                <Clock size={14} className="ml-4 mr-2 text-brand-secondary" />
                                <span>{item.answeredAt && formatDate(item.answeredAt)}</span>
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            {!isStudent && item.status !== 'completed' && (
                <div className="border-t pt-4 mt-4 space-y-4">
                    <form onSubmit={handleCustomAnswerSubmit} className="space-y-3">
                        <label htmlFor={`answer-${item.id}`} className="text-sm font-semibold text-gray-600">
                            Berikan Jawaban
                        </label>
                        <textarea
                            id={`answer-${item.id}`}
                            value={answerText}
                            onChange={(e) => setAnswerText(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                            placeholder="Ketik jawaban Anda..."
                            rows={3}
                        />
                        <button
                            type="submit"
                            disabled={!answerText.trim()}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            <Send size={16} />
                            Kirim Jawaban
                        </button>
                    </form>

                    <div className="flex items-center gap-4">
                         <p className="text-sm font-semibold text-gray-600">Atau, ubah status:</p>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => handleStatusButtonClick('pending')}
                                disabled={item.status === 'pending'}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed"
                            >
                                Belum Selesai
                            </button>
                            <button
                                onClick={() => handleStatusButtonClick('completed')}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                            >
                                Selesai
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    );
};


const QAPage: FC<QAPageProps> = ({ currentUser, qaItems, onAddQuestion, onAnswerQuestion }) => {
    const isStudent = currentUser.role === 'student';
    const [newQuestion, setNewQuestion] = useState('');

    const handleQuestionSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (newQuestion.trim()) {
            onAddQuestion(newQuestion.trim());
            setNewQuestion('');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Tanya Jawab</h1>
                <p className="mt-1 text-gray-600">{isStudent ? 'Punya pertanyaan? Ajukan di sini dan dapatkan jawaban langsung dari admin.' : 'Kelola pertanyaan yang diajukan oleh mahasiswa.'}</p>
            </div>

            {isStudent && <AskQuestionForm question={newQuestion} onQuestionChange={setNewQuestion} onSubmit={handleQuestionSubmit} />}
            
            <div className={isStudent ? "space-y-6" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
                {qaItems.length > 0 ? (
                    qaItems.map(item => (
                        <QACard key={item.id} item={item} currentUser={currentUser} onAnswerQuestion={onAnswerQuestion} />
                    ))
                ) : (
                    <Card className={`p-10 text-center ${!isStudent ? 'lg:col-span-2' : ''}`}>
                        <HelpCircle size={48} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-700">Belum Ada Pertanyaan</h3>
                        <p className="text-gray-500 mt-2">{isStudent ? 'Jadilah yang pertama untuk bertanya!' : 'Tidak ada pertanyaan dari mahasiswa saat ini.'}</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default QAPage;