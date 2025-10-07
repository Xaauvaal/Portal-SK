import { useRef, useState, useEffect, FC } from 'react';
// FIX: Fix react-router-dom import by using a namespace import.
import * as ReactRouterDOM from 'react-router-dom';
import LecturerList from './components/pages/LecturerList';
import ClassSchedule from './components/pages/ClassSchedule';
import DocumentRequirements from './components/pages/DocumentRequirements';
import AcademicCalendar from './components/pages/AcademicCalendar';
import Dashboard from './components/pages/Dashboard';
import Login from './components/pages/Login';
import Profile from './components/pages/Profile';
import QAPage from './components/pages/QAPage';
import { GraduationCap, Users, Calendar, FileText, LayoutDashboard, LogOut, User, Bell, Menu, X, HelpCircle, Clock, CheckCircle } from 'lucide-react';
import type { UserAccount, CalendarEvent, ScheduleItem, QAItem, QANotification, DocumentRequirement } from './types';
import { ACADEMIC_CALENDAR as INITIAL_ACADEMIC_CALENDAR, SCHEDULE, DOCUMENT_REQUIREMENTS as INITIAL_DOCS } from './constants';
import { VALID_NIMS } from './nim';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" 
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="modal-title"
        >
            <div className="bg-white rounded-lg shadow-xl w-full max-w-sm animate-fade-in-up" role="document">
                <div className="p-6">
                    <h3 id="modal-title" className="text-xl font-bold text-gray-800">{title}</h3>
                    <p className="mt-2 text-gray-600">{message}</p>
                </div>
                <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 rounded-b-lg">
                    <button 
                        onClick={onClose} 
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                    >
                        Batal
                    </button>
                    <button 
                        onClick={onConfirm} 
                        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        Ya, Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

const navItems = [
    { to: '/', text: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { to: '/dosen', text: 'Data Dosen', icon: <Users size={20} /> },
    { to: '/jadwal', text: 'Jadwal Kuliah', icon: <Calendar size={20} /> },
    { to: '/berkas', text: 'Syarat Berkas', icon: <FileText size={20} /> },
    { to: '/kalender', text: 'Kalender Akademik', icon: <Calendar size={20} /> },
    { to: '/tanya-jawab', text: 'Tanya Jawab', icon: <HelpCircle size={20} /> },
    { to: '/profil', text: 'Profil', icon: <User size={20} /> },
];

const Sidebar: FC = () => {
    return (
        <aside className="w-64 bg-brand-primary text-white flex-shrink-0 flex-col hidden lg:flex">
            <div className="h-20 flex items-center justify-center bg-brand-dark shadow-md">
                <GraduationCap size={32} className="text-brand-accent"/>
                <h1 className="text-xl font-bold ml-3">Portal SK</h1>
            </div>
            <nav className="flex-1 px-4 py-6">
                <ul>
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <ReactRouterDOM.NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center px-4 py-3 my-1 rounded-lg transition-colors duration-200 ${
                                    isActive
                                        ? 'bg-brand-accent text-brand-primary font-semibold'
                                        : 'hover:bg-brand-secondary hover:bg-opacity-75'
                                    }`
                                }
                            >
                                {item.icon}
                                <span className="ml-4">{item.text}</span>
                            </ReactRouterDOM.NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

const MobileSidebar: FC<{ isOpen: boolean; onClose: () => void; }> = ({ isOpen, onClose }) => {
    return (
        <div 
            className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            role="dialog"
            aria-modal="true"
        >
            {/* Overlay */}
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
            
            {/* Sidebar */}
            <aside className="relative w-72 max-w-[80vw] h-full bg-brand-primary text-white flex flex-col">
                <div className="h-20 flex items-center justify-between px-6 bg-brand-dark shadow-md">
                    <div className="flex items-center">
                        <GraduationCap size={32} className="text-brand-accent"/>
                        <h1 className="text-xl font-bold ml-3">Portal SK</h1>
                    </div>
                    <button onClick={onClose} className="p-2 text-white hover:bg-brand-secondary rounded-full" aria-label="Close menu">
                        <X size={24} />
                    </button>
                </div>
                <nav className="flex-1 px-4 py-6">
                    <ul>
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <ReactRouterDOM.NavLink
                                    to={item.to}
                                    onClick={onClose} // Close menu on navigation
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-3 my-1 rounded-lg transition-colors duration-200 ${
                                        isActive
                                            ? 'bg-brand-accent text-brand-primary font-semibold'
                                            : 'hover:bg-brand-secondary hover:bg-opacity-75'
                                        }`
                                    }
                                >
                                    {item.icon}
                                    <span className="ml-4">{item.text}</span>
                                </ReactRouterDOM.NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
        </div>
    );
}


const Header: FC<{ 
    onRequestLogout: () => void; 
    currentUser: UserAccount; 
    onToggleMobileMenu: () => void;
    qaNotifications: QANotification[];
    onMarkNotificationsAsRead: () => void;
    academicCalendar: CalendarEvent[];
}> = ({ onRequestLogout, currentUser, onToggleMobileMenu, qaNotifications, onMarkNotificationsAsRead, academicCalendar }) => {
    const location = ReactRouterDOM.useLocation();
    const currentRoute = navItems.find(item => item.to === location.pathname);
    const title = currentRoute ? currentRoute.text : 'Dashboard';

    interface AppNotification {
        id: string;
        type: 'event' | 'schedule' | 'new_question' | 'answered';
        title: string;
        details?: string;
        path: string;
    }

    const [notifications, setNotifications] = useState<AppNotification[]>([]);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [hasUnread, setHasUnread] = useState(false);
    const notificationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const today = new Date();
        const todayString = today.toISOString().split('T')[0];
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const currentDayName = days[today.getDay()] as ScheduleItem['day'];

        // Academic Events
        const todaysEvents: AppNotification[] = academicCalendar
            .filter(event => event.date === todayString)
            .map(event => ({
                id: `event-${event.id}`,
                type: 'event',
                title: event.description,
                path: '/kalender'
            }));

        // Schedule Notifications (only for students)
        let todaysSchedule: AppNotification[] = [];
        if (currentUser.role !== 'admin' && currentUser.className && currentDayName) {
            todaysSchedule = SCHEDULE
                .filter(item => {
                    if (item.day !== currentDayName) return false;
                    const userClass = currentUser.className!;
                    const courseCode = item.courseCode;
                    
                    if (courseCode === userClass) return true;

                    const userPrefix = userClass.match(/^SK[0-9]+/)?.[0];
                    const coursePrefix = courseCode.match(/^SK[0-9]+/)?.[0];
                    const userSuffix = userClass.substring(userPrefix?.length || 0);
                    const courseSuffixes = courseCode.substring(coursePrefix?.length || 0);

                    return userPrefix === coursePrefix && courseSuffixes.includes(userSuffix);
                })
                .map(item => ({
                    id: `schedule-${item.id}`,
                    type: 'schedule',
                    title: item.course,
                    details: `${item.time} - Ruang ${item.room}`,
                    path: '/jadwal'
                }));
        }

         // Q&A Notifications
        const userQANotifications: AppNotification[] = qaNotifications
            .filter(n => {
                const isAdmin = currentUser.role === 'admin';
                if (isAdmin && n.recipient === 'admin' && n.type === 'new_question' && !n.read) return true;
                if (!isAdmin && n.recipient === currentUser.username && n.type === 'answered' && !n.read) return true;
                return false;
            })
            .map(n => ({
                id: n.id,
                type: n.type,
                title: n.message,
                details: `Pada ${new Date(n.timestamp).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}`,
                path: '/tanya-jawab'
            }));

        const allNotifications = [...todaysEvents, ...todaysSchedule, ...userQANotifications].sort((a,b) => b.id.localeCompare(a.id));
        
        const hasAnyUnread = allNotifications.length > 0;
        setNotifications(allNotifications);
        setHasUnread(hasAnyUnread);
        
    }, [currentUser.className, currentUser.role, qaNotifications, currentUser.username, academicCalendar]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsPanelOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMarkAsRead = () => {
        setHasUnread(false);
        setIsPanelOpen(false);
        onMarkNotificationsAsRead();
    }

    return (
        <header className="bg-white shadow-md h-20 flex items-center justify-between px-4 sm:px-6 lg:px-10">
            <div className="flex items-center min-w-0">
                <button 
                    onClick={onToggleMobileMenu} 
                    className="lg:hidden mr-2 p-2 text-gray-600 hover:bg-gray-100 rounded-full"
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{title}</h2>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
                 <div className="relative" ref={notificationRef}>
                    <button 
                        onClick={() => setIsPanelOpen(!isPanelOpen)}
                        className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
                        aria-label="Notifications"
                    >
                        <Bell size={24} />
                        {hasUnread && notifications.length > 0 && (
                             <span className="absolute top-0 right-0 flex h-5 w-5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-xs items-center justify-center">{notifications.length}</span>
                            </span>
                        )}
                    </button>
                    {isPanelOpen && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-20 border">
                            <div className="p-4">
                                <h4 className="font-bold text-gray-800">Notifikasi</h4>
                            </div>
                            <ul className="divide-y max-h-96 overflow-y-auto">
                                {notifications.length > 0 ? (
                                    notifications.map(notif => (
                                        <li key={notif.id}>
                                            <ReactRouterDOM.Link 
                                                to={notif.path} 
                                                className="block p-4 hover:bg-gray-50"
                                                onClick={() => setIsPanelOpen(false)}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-1">
                                                        {notif.type === 'new_question' && <HelpCircle size={18} className="text-brand-secondary flex-shrink-0" />}
                                                        {notif.type === 'answered' && <CheckCircle size={18} className="text-green-600 flex-shrink-0" />}
                                                        {notif.type === 'event' && <Calendar size={18} className="text-red-500 flex-shrink-0" />}
                                                        {notif.type === 'schedule' && <Clock size={18} className="text-gray-500 flex-shrink-0" />}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-800 font-semibold">{notif.title}</p>
                                                        {notif.details && <p className="text-xs text-gray-500 mt-1">{notif.details}</p>}
                                                    </div>
                                                </div>
                                            </ReactRouterDOM.Link>
                                        </li>
                                    ))
                                ) : (
                                     <li className="p-4 text-sm text-center text-gray-500">Tidak ada notifikasi baru.</li>
                                )}
                            </ul>
                           {notifications.length > 0 && (
                            <div className="p-2 bg-gray-50 border-t">
                                <button onClick={handleMarkAsRead} className="w-full text-center text-sm font-semibold text-brand-secondary hover:text-brand-primary transition-colors">
                                    Tandai semua sudah dibaca
                                </button>
                            </div>
                           )}
                        </div>
                    )}
                 </div>
                 <ReactRouterDOM.Link to="/profil" aria-label="View Profile">
                    <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden cursor-pointer hover:ring-2 hover:ring-brand-accent transition-all">
                        {currentUser.photoUrl ? (
                            <img src={currentUser.photoUrl} alt="User Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                               <User size={24} className="text-gray-500" />
                            </div>
                        )}
                    </div>
                </ReactRouterDOM.Link>
                 <button
                  onClick={onRequestLogout}
                  className="flex items-center gap-2 p-2 rounded-md text-gray-600 hover:bg-red-100 hover:text-red-600 transition-colors"
                  aria-label="Logout"
                >
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    );
}

const MainLayout: FC<{ 
    onRequestLogout: () => void; 
    currentUser: UserAccount;
    qaItems: QAItem[];
    qaNotifications: QANotification[];
    onAddQuestion: (question: string) => void;
    onAnswerQuestion: (id: number, answer: string, status: 'pending' | 'completed') => void;
    onMarkNotificationsAsRead: () => void;
    onChangePassword: (currentPassword: string, newPassword: string) => { success: boolean; message: string; };
    onUpdateProfilePicture: (photoUrl: string) => void;
    onUpdateClassName: (className: string) => void;
    
    documentRequirements: DocumentRequirement[];
    onAddDocument: (doc: Omit<DocumentRequirement, 'id'>) => void;
    onDeleteDocument: (id: number) => void;
    
    academicCalendar: CalendarEvent[];
    onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
    onDeleteEvent: (id: number) => void;
}> = (props) => {
    const { 
        onRequestLogout, currentUser, onChangePassword, onUpdateProfilePicture, onUpdateClassName, 
        qaItems, onAddQuestion, onAnswerQuestion, qaNotifications, onMarkNotificationsAsRead,
        documentRequirements, onAddDocument, onDeleteDocument,
        academicCalendar, onAddEvent, onDeleteEvent
    } = props;
    
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100 font-sans">
            <Sidebar />
            <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
            <div className="flex-1 flex flex-col min-w-0">
                <Header 
                    onRequestLogout={onRequestLogout} 
                    currentUser={currentUser} 
                    onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                    qaNotifications={qaNotifications}
                    onMarkNotificationsAsRead={onMarkNotificationsAsRead}
                    academicCalendar={academicCalendar}
                />
                <main className="flex-1 p-4 sm:p-6 lg:p-10 bg-brand-light">
                    <ReactRouterDOM.Routes>
                        <ReactRouterDOM.Route path="/" element={<Dashboard academicCalendar={academicCalendar} />} />
                        <ReactRouterDOM.Route path="/dosen" element={<LecturerList />} />
                        <ReactRouterDOM.Route path="/jadwal" element={<ClassSchedule />} />
                        <ReactRouterDOM.Route path="/berkas" element={
                            <DocumentRequirements 
                                currentUser={currentUser} 
                                documents={documentRequirements} 
                                onAddDocument={onAddDocument} 
                                onDeleteDocument={onDeleteDocument} 
                            />} 
                        />
                        <ReactRouterDOM.Route path="/kalender" element={
                            <AcademicCalendar 
                                currentUser={currentUser}
                                events={academicCalendar}
                                onAddEvent={onAddEvent}
                                onDeleteEvent={onDeleteEvent}
                            />} 
                        />
                        <ReactRouterDOM.Route path="/tanya-jawab" element={<QAPage currentUser={currentUser} qaItems={qaItems} onAddQuestion={onAddQuestion} onAnswerQuestion={onAnswerQuestion} />} />
                        {/* FIX: Corrected variable name from 'handleChangePassword' to 'onChangePassword' to match the props received by MainLayout. */}
                        <ReactRouterDOM.Route path="/profil" element={<Profile currentUser={currentUser} onChangePassword={onChangePassword} onUpdateProfilePicture={onUpdateProfilePicture} onUpdateClassName={onUpdateClassName} />} />
                         <ReactRouterDOM.Route path="*" element={<ReactRouterDOM.Navigate to="/" replace />} />
                    </ReactRouterDOM.Routes>
                </main>
            </div>
        </div>
    );
};

const App: FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => !!sessionStorage.getItem('isAuthenticated'));
    const [users, setUsers] = useState<UserAccount[]>(() => {
        const savedUsers = localStorage.getItem('users');
        return savedUsers ? JSON.parse(savedUsers) : [];
    });
     const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
        const savedUser = sessionStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [qaItems, setQaItems] = useState<QAItem[]>(() => {
        const savedQA = localStorage.getItem('qaItems');
        return savedQA ? JSON.parse(savedQA) : [];
    });
    const [qaNotifications, setQaNotifications] = useState<QANotification[]>(() => {
        const saved = localStorage.getItem('qaNotifications');
        return saved ? JSON.parse(saved) : [];
    });
    
    const [documentRequirements, setDocumentRequirements] = useState<DocumentRequirement[]>(() => {
        const saved = localStorage.getItem('documentRequirements');
        return saved ? JSON.parse(saved) : INITIAL_DOCS;
    });

    const [academicCalendar, setAcademicCalendar] = useState<CalendarEvent[]>(() => {
        const saved = localStorage.getItem('academicCalendar');
        return saved ? JSON.parse(saved) : INITIAL_ACADEMIC_CALENDAR;
    });

    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('qaItems', JSON.stringify(qaItems));
    }, [qaItems]);

    useEffect(() => {
        localStorage.setItem('qaNotifications', JSON.stringify(qaNotifications));
    }, [qaNotifications]);

    useEffect(() => {
        localStorage.setItem('documentRequirements', JSON.stringify(documentRequirements));
    }, [documentRequirements]);

    useEffect(() => {
        localStorage.setItem('academicCalendar', JSON.stringify(academicCalendar));
    }, [academicCalendar]);

    useEffect(() => {
        if (isAuthenticated && currentUser) {
            sessionStorage.setItem('isAuthenticated', 'true');
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        } else {
            sessionStorage.removeItem('isAuthenticated');
            sessionStorage.removeItem('currentUser');
        }
    }, [isAuthenticated, currentUser]);
    
    // Admin content management handlers
    const handleAddDocument = (doc: Omit<DocumentRequirement, 'id'>) => {
        const newDoc: DocumentRequirement = { id: Date.now(), ...doc };
        setDocumentRequirements(prev => [newDoc, ...prev]);
    };

    const handleDeleteDocument = (id: number) => {
        setDocumentRequirements(prev => prev.filter(doc => doc.id !== id));
    };

    const handleAddEvent = (event: Omit<CalendarEvent, 'id'>) => {
        const newEvent: CalendarEvent = { id: Date.now(), ...event };
        setAcademicCalendar(prev => [...prev, newEvent].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    };

    const handleDeleteEvent = (id: number) => {
        setAcademicCalendar(prev => prev.filter(event => event.id !== id));
    };


    const handleAddQuestion = (questionText: string) => {
        if (!currentUser || currentUser.role === 'admin') return;
        
        const newQuestion: QAItem = {
            id: Date.now(),
            question: questionText,
            askedBy: currentUser.username,
            askedAt: new Date().toISOString(),
            answer: null,
            answeredBy: null,
            answeredAt: null,
            status: 'unanswered',
        };
        setQaItems(prevItems => [newQuestion, ...prevItems]);

        const newNotification: QANotification = {
            id: `qa-${Date.now()}`,
            type: 'new_question',
            questionId: newQuestion.id,
            message: `Pertanyaan baru dari NIM ${currentUser.username.split('@')[0]}`,
            recipient: 'admin',
            read: false,
            timestamp: new Date().toISOString(),
        };
        setQaNotifications(prev => [...prev, newNotification]);
    };

    const handleAnswerQuestion = (questionId: number, answerText: string, status: 'pending' | 'completed') => {
        if (!currentUser || currentUser.role !== 'admin') return;

        let questionAsker: string | null = null;
        
        setQaItems(prevItems => {
            const updatedItems = prevItems.map(item => {
                if (item.id === questionId) {
                    questionAsker = item.askedBy;
                    return {
                        ...item,
                        answer: answerText,
                        answeredBy: 'Admin',
                        answeredAt: new Date().toISOString(),
                        status: status,
                    };
                }
                return item;
            });
            return updatedItems;
        });
        
        if (questionAsker) {
             const newNotification: QANotification = {
                id: `qa-${Date.now()}`,
                type: 'answered',
                questionId: questionId,
                message: `Pertanyaan Anda telah ${status === 'completed' ? 'dijawab' : 'diproses'}.`,
                recipient: questionAsker,
                read: false,
                timestamp: new Date().toISOString(),
            };
            setQaNotifications(prev => [...prev, newNotification]);
        }
    };

     const handleMarkNotificationsAsRead = () => {
        if (!currentUser) return;
        setQaNotifications(prev => 
            prev.map(n => {
                const isForAdmin = currentUser.role === 'admin' && n.recipient === 'admin';
                const isForStudent = n.recipient === currentUser.username;
                if ((isForAdmin || isForStudent) && !n.read) {
                    return { ...n, read: true };
                }
                return n;
            })
        );
    };

    const handleLogin = (username: string, password: string): { success: boolean; message: string } => {
        const trimmedUsername = username.trim().toLowerCase();
        const trimmedPassword = password.trim();

        if (trimmedUsername === '' || trimmedPassword === '') {
            return { success: false, message: 'Username atau password tidak boleh kosong.' };
        }
        
        // Admin Login Check
        if (trimmedUsername === 'admin@portal.sk' && trimmedPassword === 'admin123') {
            const adminUser: UserAccount = {
                username: trimmedUsername,
                password: trimmedPassword,
                role: 'admin'
            };
            setIsAuthenticated(true);
            setCurrentUser(adminUser);
            return { success: true, message: '' };
        }

        // Student Login Check
        const user = users.find(u => u.username.toLowerCase() === trimmedUsername);
        
        if (user && user.password === trimmedPassword) {
            setIsAuthenticated(true);
            setCurrentUser(user);
            return { success: true, message: '' };
        }

        return { success: false, message: 'Akun tidak ditemukan atau password salah.' };
    };
    
    const handleCreateAccount = (username: string, password: string): { success: boolean; message: string } => {
        const trimmedUsername = username.trim().toLowerCase();
        const trimmedPassword = password.trim();
        
        if (trimmedUsername === '' || trimmedPassword === '') {
             return { success: false, message: 'Semua kolom harus diisi.' };
        }

        if (trimmedPassword.length < 6) {
            return { success: false, message: 'Password minimal harus 6 karakter.' };
        }

        if (!trimmedUsername.endsWith('@student.unsri.ac.id')) {
            return { success: false, message: 'Email harus menggunakan @student.unsri.ac.id.' };
        }

        const nim = trimmedUsername.split('@')[0];
        if (!VALID_NIMS.includes(nim)) {
            return { success: false, message: 'NIM Tidak Terdaftar, Akun Tidak Bisa Dibuat' };
        }
        
        const existingUser = users.find(u => u.username.toLowerCase() === trimmedUsername);
        if (existingUser) {
            return { success: false, message: 'Akun dengan email ini sudah terdaftar.' };
        }

        const newUser: UserAccount = { username: trimmedUsername, password: trimmedPassword, role: 'student' };
        setUsers(prevUsers => [...prevUsers, newUser]);

        return { success: true, message: 'Akun berhasil dibuat! Silakan login.' };
    };

    const handleChangePassword = (currentPassword: string, newPassword: string): { success: boolean; message: string; } => {
        if (!currentUser) {
            return { success: false, message: 'Tidak ada pengguna yang masuk.' };
        }

        // Handle admin password change separately if needed, for now it's local
        if (currentUser.role === 'admin') {
             if (currentUser.password !== currentPassword) {
                return { success: false, message: 'Password saat ini salah.' };
            }
             const updatedAdmin = { ...currentUser, password: newPassword };
             setCurrentUser(updatedAdmin);
             // Note: This only changes session state, not persisted. For a real app, this would be an API call.
             return { success: true, message: 'Password admin berhasil diubah untuk sesi ini.' };
        }

        const userIndex = users.findIndex(u => u.username === currentUser.username);
        if (userIndex === -1) {
            return { success: false, message: 'Pengguna tidak ditemukan.' };
        }

        const user = users[userIndex];
        if (user.password !== currentPassword) {
            return { success: false, message: 'Password saat ini salah.' };
        }

        const updatedUsers = [...users];
        updatedUsers[userIndex] = { ...user, password: newPassword };
        setUsers(updatedUsers);
        setCurrentUser(updatedUsers[userIndex]);

        return { success: true, message: 'Password berhasil diubah.' };
    };

    const handleUpdateProfilePicture = (photoUrl: string) => {
        if (!currentUser) return;

        if (currentUser.role === 'admin') {
            setCurrentUser({ ...currentUser, photoUrl });
            return;
        }

        const updatedUsers = users.map(u =>
            u.username === currentUser.username ? { ...u, photoUrl } : u
        );
        setUsers(updatedUsers);

        const updatedCurrentUser = { ...currentUser, photoUrl };
        setCurrentUser(updatedCurrentUser);
    };

    const handleUpdateClassName = (className: string) => {
        if (!currentUser || currentUser.role === 'admin') return;

        const updatedUsers = users.map(u =>
            u.username === currentUser.username ? { ...u, className } : u
        );
        setUsers(updatedUsers);

        const updatedCurrentUser = { ...currentUser, className };
        setCurrentUser(updatedCurrentUser);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
        setIsLogoutModalOpen(false);
    };

    return (
        <>
            <ReactRouterDOM.Routes>
                <ReactRouterDOM.Route
                    path="/login"
                    element={
                        isAuthenticated ? <ReactRouterDOM.Navigate to="/" replace /> : <Login onLogin={handleLogin} onCreateAccount={handleCreateAccount} />
                    }
                />
                <ReactRouterDOM.Route
                    path="/*"
                    element={
                        isAuthenticated && currentUser ? (
                            <MainLayout 
                                onRequestLogout={() => setIsLogoutModalOpen(true)} 
                                currentUser={currentUser} 
                                qaItems={qaItems}
                                qaNotifications={qaNotifications}
                                onAddQuestion={handleAddQuestion}
                                onAnswerQuestion={handleAnswerQuestion}
                                onMarkNotificationsAsRead={handleMarkNotificationsAsRead}
                                onChangePassword={handleChangePassword} 
                                onUpdateProfilePicture={handleUpdateProfilePicture} 
                                onUpdateClassName={handleUpdateClassName} 
                                documentRequirements={documentRequirements}
                                onAddDocument={handleAddDocument}
                                onDeleteDocument={handleDeleteDocument}
                                academicCalendar={academicCalendar}
                                onAddEvent={handleAddEvent}
                                onDeleteEvent={handleDeleteEvent}
                            />
                        ) : (
                            <ReactRouterDOM.Navigate to="/login" replace />
                        )
                    }
                />
            </ReactRouterDOM.Routes>
            <ConfirmationModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleLogout}
                title="Konfirmasi Logout"
                message="Apakah Anda yakin ingin keluar dari sesi ini?"
            />
        </>
    );
};


export default App;
