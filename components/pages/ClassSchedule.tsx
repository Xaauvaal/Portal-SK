import { useState, useMemo, FC } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { SCHEDULE } from '../../constants';
import type { ScheduleItem } from '../../types';
import { ArrowLeft, ArrowUp, ArrowDown, User, MapPin, Users, Star } from 'lucide-react';

const days: ScheduleItem['day'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

type SortDirection = 'ascending' | 'descending';
interface SortConfig {
  key: keyof ScheduleItem;
  direction: SortDirection;
}

const getInitialDay = (): ScheduleItem['day'] => {
  const dayIndex = new Date().getDay(); // Sunday - 0, Monday - 1, ..., Saturday - 6
  const dayMap: { [key: number]: ScheduleItem['day'] } = {
    1: 'Senin',
    2: 'Selasa',
    3: 'Rabu',
    4: 'Kamis',
    5: 'Jumat',
  };
  // Default to Senin if it's a weekend
  return dayMap[dayIndex] || 'Senin';
};


const ClassSchedule: FC = () => {
  const navigate = ReactRouterDOM.useNavigate();
  const [activeDay, setActiveDay] = useState<ScheduleItem['day']>(getInitialDay());
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'time', direction: 'ascending' });

  const filteredSchedule = SCHEDULE.filter(item => item.day === activeDay);

  const sortedSchedule = useMemo(() => {
    let sortableItems = [...filteredSchedule];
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
  }, [filteredSchedule, sortConfig]);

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
      ? <ArrowUp size={14} className="ml-1" /> 
      : <ArrowDown size={14} className="ml-1" />;
  };

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 mb-6 text-brand-secondary hover:text-brand-primary font-semibold transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex space-x-1 bg-brand-light p-1 rounded-lg">
            {days.map(day => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`w-full py-2.5 text-sm font-semibold leading-5 rounded-lg transition-colors duration-200
                  ${activeDay === day ? 'bg-brand-primary text-white shadow' : 'text-brand-secondary hover:bg-white/80'}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet View: Card List */}
        <div className="lg:hidden p-4 space-y-4 bg-gray-50">
           {sortedSchedule.length > 0 ? (
                sortedSchedule.map((item) => (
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
                ))
            ) : (
                 <div className="px-6 py-12 text-center text-gray-500">
                    <p>Tidak ada jadwal kuliah untuk hari ini.</p>
                </div>
            )}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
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
                  <button onClick={() => requestSort('courseCode')} className="flex items-center hover:text-gray-900 transition-colors">
                    Kelas{getSortIcon('courseCode')}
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
                <th scope="col" className="px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                   <button onClick={() => requestSort('credits')} className="flex items-center mx-auto hover:text-gray-900 transition-colors">
                    SKS{getSortIcon('credits')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedSchedule.length > 0 ? (
                sortedSchedule.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{item.time}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">{item.course}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.courseCode}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.lecturer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.room}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center">{item.credits}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    Tidak ada jadwal kuliah untuk hari ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClassSchedule;
