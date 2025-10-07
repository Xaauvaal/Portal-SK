import { useState, useMemo, FC, ReactNode } from 'react';
// FIX: Fix react-router-dom import by using a namespace import.
import * as ReactRouterDOM from 'react-router-dom';
import Card from '../common/Card';
import { Users, Calendar, FileText, GraduationCap, ArrowUp, ArrowDown, User, MapPin, Star } from 'lucide-react';
import { LECTURERS, SCHEDULE } from '../../constants';
import type { ScheduleItem, CalendarEvent } from '../../types';

const QuickLinkCard: FC<{ to: string; icon: ReactNode; title: string; subtitle: string; }> = ({ to, icon, title, subtitle }) => (
  <ReactRouterDOM.Link to={to} className="block hover:scale-105 transform transition-transform duration-300">
    <Card className="p-6 flex flex-col items-center text-center h-full">
      <div className="bg-brand-light text-brand-primary p-4 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </Card>
  </ReactRouterDOM.Link>
);

type SortDirection = 'ascending' | 'descending';
interface SortConfig {
  key: keyof ScheduleItem;
  direction: SortDirection;
}

interface DashboardProps {
    academicCalendar: CalendarEvent[];
}

const Dashboard: FC<DashboardProps> = ({ academicCalendar }) => {
    const today = new Date();

    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const startOfToday = new Date(currentYear, currentMonth, today.getDate());

    const upcomingEvent = academicCalendar
      .filter(event => {
        const eventDate = new Date(event.date);
        return (
          eventDate.getFullYear() >= currentYear &&
          eventDate >= startOfToday
        );
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
      
    const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'time', direction: 'ascending' });

    const days: ReadonlyArray<string> = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const currentDayName = days[today.getDay()];
    
    const todaysSchedule = SCHEDULE.filter(item => item.day === currentDayName);

    const sortedSchedule = useMemo(() => {
        let sortableItems = [...todaysSchedule];
        if (sortConfig.key) {
          sortableItems.sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (aValue < bValue) {
              return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (aValue > bValue) {
              return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
          });
        }
        return sortableItems;
    }, [todaysSchedule, sortConfig]);

    const requestSort = (key: keyof ScheduleItem) => {
        let direction: SortDirection = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (columnKey: keyof ScheduleItem) => {
        if (sortConfig.key !== columnKey) return null;
        return sortConfig.direction === 'ascending' 
          ? <ArrowUp size={14} className="ml-1 inline" /> 
          : <ArrowDown size={14} className="ml-1 inline" />;
    };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Selamat Datang di Portal Mahasiswa Sistem Komputer</h1>
        <p className="mt-2 text-gray-600">Semua informasi akademik Anda di satu tempat.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickLinkCard to="/dosen" icon={<Users size={28}/>} title="Data Dosen" subtitle={`${LECTURERS.length} Dosen Terdaftar`} />
        <QuickLinkCard to="/jadwal" icon={<Calendar size={28}/>} title="Jadwal Kuliah" subtitle={`${SCHEDULE.length} Mata Kuliah`} />
        <QuickLinkCard to="/berkas" icon={<FileText size={28}/>} title="Syarat Berkas" subtitle="Administrasi Akademik" />
        <QuickLinkCard to="/kalender" icon={<GraduationCap size={28}/>} title="Kalender Akademik" subtitle="Jadwal & Acara" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Jadwal Hari Ini ({currentDayName})</h2>
             <Card className="h-96 overflow-hidden">
                 {sortedSchedule.length > 0 ? (
                    <>
                        {/* Desktop View: Table */}
                        <div className="hidden lg:block overflow-auto h-full">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50 sticky top-0 z-10">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    <button onClick={() => requestSort('time')} className="flex items-center hover:text-gray-900 transition-colors">
                                        Jam{getSortIcon('time')}
                                    </button>
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    <button onClick={() => requestSort('course')} className="flex items-center hover:text-gray-900 transition-colors">
                                        Mata Kuliah{getSortIcon('course')}
                                    </button>
                                    </th>
                                     <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    <button onClick={() => requestSort('lecturer')} className="flex items-center hover:text-gray-900 transition-colors">
                                        Dosen{getSortIcon('lecturer')}
                                    </button>
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    <button onClick={() => requestSort('room')} className="flex items-center hover:text-gray-900 transition-colors">
                                        Ruang{getSortIcon('room')}
                                    </button>
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    <button onClick={() => requestSort('courseCode')} className="flex items-center hover:text-gray-900 transition-colors">
                                        Kelas{getSortIcon('courseCode')}
                                    </button>
                                    </th>
                                </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {sortedSchedule.map((item) => (
                                      <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-800">{item.time}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{item.course}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 truncate max-w-xs" title={item.lecturer}>{item.lecturer}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.room}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.courseCode}</td>
                                      </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* Mobile & Tablet View: Card List */}
                        <div className="lg:hidden p-4 space-y-4 bg-gray-50 overflow-y-auto h-full">
                            {sortedSchedule.map((item) => (
                                <div key={item.id} className="bg-white rounded-lg shadow p-4 space-y-3">
                                    <div className="flex justify-between items-start gap-2">
                                        <h3 className="font-bold text-base text-brand-primary ">{item.course}</h3>
                                        <span className="text-sm font-mono bg-brand-light text-brand-secondary px-2 py-1 rounded-md whitespace-nowrap">{item.time}</span>
                                    </div>
                                    <hr />
                                    <p className="text-sm text-gray-700 flex items-start gap-2">
                                        <User size={16} className="text-brand-secondary flex-shrink-0 mt-0.5" />
                                        <span title={item.lecturer}>{item.lecturer}</span>
                                    </p>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Users size={16} className="text-brand-secondary flex-shrink-0" />
                                            <span>{item.courseCode}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <MapPin size={16} className="text-brand-secondary flex-shrink-0" />
                                            <span>{item.room}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Star size={16} className="text-brand-secondary flex-shrink-0" />
                                            <span>{item.credits} SKS</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                 ) : (
                    <div className="flex items-center justify-center h-full min-h-[10rem] p-6">
                        <p className="text-gray-500">Tidak ada jadwal kuliah hari ini. Selamat beristirahat!</p>
                    </div>
                 )}
             </Card>
        </div>
        <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pengumuman Penting</h2>
            <Card className="p-6">
                {upcomingEvent ? (
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-brand-accent text-brand-primary rounded-lg font-bold text-lg">
                            {new Date(upcomingEvent.date).toLocaleDateString('id-ID', { day: '2-digit' })}
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800">{upcomingEvent.description}</p>
                            <p className="text-sm text-gray-500">{new Date(upcomingEvent.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500">Tidak ada pengumuman mendatang untuk bulan ini.</p>
                )}
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
