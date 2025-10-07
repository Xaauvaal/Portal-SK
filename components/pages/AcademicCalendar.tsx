import { useState, useMemo, FC, ReactNode, FormEvent } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import type { CalendarEvent, UserAccount } from '../../types';
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Tag, Flag, ChevronDown, Trash2, PlusCircle } from 'lucide-react';
import Card from '../common/Card';

const categoryStyles: { [key in CalendarEvent['category']]: string } = {
  Akademik: 'bg-blue-600',
  Libur: 'bg-green-500',
  Penting: 'bg-red-600',
};

const categoryTextColors: { [key in CalendarEvent['category']]: string } = {
  Akademik: 'text-blue-700',
  Libur: 'text-green-600',
  Penting: 'text-red-700',
};

const categoryIcons: { [key in CalendarEvent['category']]: ReactNode } = {
    Akademik: <Calendar size={18} className="text-blue-700" />,
    Libur: <Flag size={18} className="text-green-600" />,
    Penting: <Tag size={18} className="text-red-700" />,
};

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const Header: FC<{
    currentDate: Date;
    onPrev: () => void;
    onNext: () => void;
    onMonthChange: (month: number) => void;
    onYearChange: (year: number) => void;
    availableYears: number[];
}> = ({ currentDate, onPrev, onNext, onMonthChange, onYearChange, availableYears }) => (
  <div className="flex flex-col sm:flex-row items-center justify-between px-2 py-4 gap-4">
    <div className="flex items-center gap-2">
        <div className="relative">
            <select
                value={currentDate.getMonth()}
                onChange={(e) => onMonthChange(parseInt(e.target.value, 10))}
                className="appearance-none w-36 bg-white border border-gray-300 text-brand-secondary font-semibold py-2 px-3 pr-8 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary transition"
            >
                {monthNames.map((name, index) => (
                    <option key={name} value={index}>{name}</option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={20} />
            </div>
        </div>
        <div className="relative">
            <select
                value={currentDate.getFullYear()}
                onChange={(e) => onYearChange(parseInt(e.target.value, 10))}
                className="appearance-none w-24 bg-white border border-gray-300 text-brand-secondary font-semibold py-2 px-3 pr-8 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary transition"
            >
                {availableYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                ))}
            </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={20} />
            </div>
        </div>
    </div>
    <div className="flex items-center gap-2">
      <button onClick={onPrev} className="p-2 rounded-full hover:bg-gray-200 transition-colors">
        <ChevronLeft size={24} className="text-gray-600" />
      </button>
      <button onClick={onNext} className="p-2 rounded-full hover:bg-gray-200 transition-colors">
        <ChevronRight size={24} className="text-gray-600" />
      </button>
    </div>
  </div>
);

const CalendarGrid: FC<{
  currentDate: Date;
  onDateClick: (date: Date) => void;
  selectedDate: Date | null;
  eventsByDate: Map<string, CalendarEvent[]>;
}> = ({ currentDate, onDateClick, selectedDate, eventsByDate }) => {
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysOfWeek = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
  const daysOfWeekFull = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  
  const startDay = firstDay === 0 ? 6 : firstDay - 1;

  const blanks = Array(startDay).fill(null);
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  
  const today = new Date();
  const isSameDay = (d1: Date, d2: Date) => d1.toDateString() === d2.toDateString();

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-7 bg-gray-50 divide-x divide-gray-200">
            {daysOfWeekFull.map((day, i) => <div key={day} className="py-2 text-center text-xs sm:text-sm font-semibold text-gray-500">
                <span className="hidden sm:inline">{day}</span>
                <span className="sm:hidden">{daysOfWeek[i]}</span>
            </div>)}
        </div>
        <div className="grid grid-cols-7 divide-y divide-x divide-gray-200">
            {blanks.map((_, i) => <div key={`blank-${i}`} className="h-16 sm:h-20" />)}
            {dates.map((date) => {
                const dayDate = new Date(year, month, date);
                const dateString = dayDate.toISOString().split('T')[0];
                const dayEvents = eventsByDate.get(dateString) || [];
                const isSelected = isSameDay(dayDate, selectedDate || new Date(0));
                const isToday = isSameDay(dayDate, today);
                
                return (
                    <div key={date} className="h-16 sm:h-20 flex items-center justify-center p-1">
                        <button
                            onClick={() => onDateClick(dayDate)}
                            className={`relative h-10 w-10 sm:h-12 sm:w-12 rounded-lg flex items-center justify-center transition-colors text-gray-800
                            ${isSelected ? 'bg-brand-accent text-brand-primary font-bold' : 'hover:bg-brand-light'}
                            ${isToday && !isSelected ? 'ring-2 ring-brand-secondary' : ''}
                            `}
                        >
                            <span className="text-sm">{date}</span>
                            {dayEvents.length > 0 && (
                                <div className="absolute bottom-1 sm:bottom-1.5 flex gap-1">
                                    {Object.keys(categoryStyles).map(category => {
                                        if(dayEvents.some(e => e.category === category)) {
                                            return <div key={category} className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${categoryStyles[category as CalendarEvent['category']]}`} />;
                                        }
                                        return null;
                                    })}
                                </div>
                            )}
                        </button>
                    </div>
                );
            })}
        </div>
    </div>
  );
};

interface AcademicCalendarProps {
    currentUser: UserAccount;
    events: CalendarEvent[];
    onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
    onDeleteEvent: (id: number) => void;
}

const AcademicCalendar: FC<AcademicCalendarProps> = ({ currentUser, events, onAddEvent, onDeleteEvent }) => {
  const navigate = ReactRouterDOM.useNavigate();
  const [currentDate, setCurrentDate] = useState(() => new Date()); // Default to today
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => new Date()); // Select today by default

  const [newDescription, setNewDescription] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('Akademik');

  const isAdmin = currentUser.role === 'admin';

  const eventsByDate = useMemo(() => {
    return events.reduce((map, event) => {
      const date = event.date;
      if (!map.has(date)) {
        map.set(date, []);
      }
      map.get(date)?.push(event);
      return map;
    }, new Map<string, CalendarEvent[]>());
  }, [events]);

  const availableYears = useMemo(() => {
    const years = new Set(events.map(event => new Date(event.date).getFullYear()));
    const currentYear = new Date().getFullYear();
    years.add(currentYear); // Always include the current year
    return Array.from(years).sort();
  }, [events]);

  const handlePrevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  
  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleMonthChange = (month: number) => {
      setCurrentDate(new Date(currentDate.getFullYear(), month, 1));
  };
  
  const handleYearChange = (year: number) => {
      setCurrentDate(new Date(year, currentDate.getMonth(), 1));
  };

  const handleAddEvent = (e: FormEvent) => {
      e.preventDefault();
      if (!newDescription || !newDate) {
          alert("Deskripsi dan tanggal harus diisi.");
          return;
      }
      onAddEvent({
          description: newDescription,
          date: newDate,
          category: newCategory,
      });
      setNewDescription('');
  };

  const selectedEvents = selectedDate ? eventsByDate.get(selectedDate.toISOString().split('T')[0]) || [] : [];
  
  return (
    <div className="space-y-6">
       <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-brand-secondary hover:text-brand-primary font-semibold transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>

      {isAdmin && (
          <Card className="p-6 bg-gray-50 border border-gray-200">
             <h2 className="text-xl font-bold text-gray-800 mb-4">Panel Admin: Tambah Acara</h2>
             <form onSubmit={handleAddEvent} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-2">
                    <label htmlFor="event-desc" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Acara</label>
                    <input type="text" id="event-desc" value={newDescription} onChange={e => setNewDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary" required/>
                </div>
                 <div>
                    <label htmlFor="event-date" className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                    <input type="date" id="event-date" value={newDate} onChange={e => setNewDate(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary" required/>
                </div>
                 <div>
                    <label htmlFor="event-cat" className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                    <select id="event-cat" value={newCategory} onChange={e => setNewCategory(e.target.value as CalendarEvent['category'])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary">
                        <option value="Akademik">Akademik</option>
                        <option value="Libur">Libur</option>
                        <option value="Penting">Penting</option>
                    </select>
                </div>
                <div className="lg:col-start-4">
                    <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-secondary text-white font-semibold rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors">
                        <PlusCircle size={18} />
                        <span>Tambah</span>
                    </button>
                </div>
             </form>
          </Card>
      )}

      <div className="bg-white rounded-xl shadow-md p-4">
        <Header
            currentDate={currentDate}
            onPrev={handlePrevMonth}
            onNext={handleNextMonth}
            onMonthChange={handleMonthChange}
            onYearChange={handleYearChange}
            availableYears={availableYears}
        />
        <CalendarGrid
          currentDate={currentDate}
          selectedDate={selectedDate}
          onDateClick={setSelectedDate}
          eventsByDate={eventsByDate}
        />
        <div className="flex justify-center flex-wrap gap-4 sm:gap-6 mt-4 text-sm font-semibold">
            {Object.entries(categoryStyles).map(([category, color]) => (
                <div key={category} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${color}`} />
                    <span className={categoryTextColors[category as CalendarEvent['category']]}>{category}</span>
                </div>
            ))}
        </div>
      </div>
      
      {selectedDate && (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="font-bold text-lg mb-4 text-brand-secondary">
                Acara pada {selectedDate.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </h3>
            {selectedEvents.length > 0 ? (
                <ul className="space-y-4">
                    {selectedEvents.map(event => (
                        <li key={event.id} className="flex items-start gap-4 group">
                            <div className="mt-1">{categoryIcons[event.category]}</div>
                            <div className="flex-grow">
                                <p className="font-semibold text-gray-800">{event.description}</p>
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full 
                                    ${event.category === 'Akademik' ? 'bg-blue-100 text-blue-800' : ''}
                                    ${event.category === 'Libur' ? 'bg-green-100 text-green-800' : ''}
                                    ${event.category === 'Penting' ? 'bg-red-100 text-red-800' : ''}
                                `}>
                                    {event.category}
                                </span>
                            </div>
                            {isAdmin && (
                                <button onClick={() => onDeleteEvent(event.id)}
                                    className="p-1.5 text-red-500 hover:bg-red-100 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                    aria-label={`Hapus ${event.description}`}
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500">Tidak ada acara untuk tanggal ini.</p>
            )}
        </div>
      )}
    </div>
  );
};

export default AcademicCalendar;