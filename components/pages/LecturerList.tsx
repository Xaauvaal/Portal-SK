import { FC } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { LECTURERS } from '../../constants';
import Card from '../common/Card';
import type { Lecturer } from '../../types';
import { Mail, Briefcase, ArrowLeft } from 'lucide-react';

const LecturerCard: FC<{ lecturer: Lecturer }> = ({ lecturer }) => {
  return (
    <Card className="flex flex-col items-center p-6 text-center">
      <img
        className="w-28 h-28 rounded-full mb-4 object-cover ring-4 ring-brand-light"
        src={lecturer.photoUrl}
        alt={lecturer.name}
      />
      <h3 className="text-lg font-bold text-gray-900">{lecturer.name}</h3>
      <p className="text-sm text-gray-500 mb-2">NIP: {lecturer.nip}</p>
      
      <div className="flex items-center text-gray-600 mt-2">
        <Mail size={14} className="mr-2"/>
        <a href={`mailto:${lecturer.email}`} className="text-sm text-brand-secondary hover:underline">
            {lecturer.email}
        </a>
      </div>
    </Card>
  );
};

const LecturerList: FC = () => {
  const navigate = ReactRouterDOM.useNavigate();

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 mb-6 text-brand-secondary hover:text-brand-primary font-semibold transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {LECTURERS.map((lecturer) => (
          <LecturerCard key={lecturer.id} lecturer={lecturer} />
        ))}
      </div>
    </div>
  );
};

export default LecturerList;