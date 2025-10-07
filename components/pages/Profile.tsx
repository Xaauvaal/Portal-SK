import { useState, useMemo, FC, FormEvent, ChangeEvent } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import type { UserAccount } from '../../types';
import Card from '../common/Card';
import { User, KeyRound, Mail, Award, Save, Camera, BookCopy, ArrowLeft, Shield } from 'lucide-react';
import { SCHEDULE } from '../../constants';
import { STUDENT_DATA } from '../../studentData';

interface ProfileProps {
  currentUser: UserAccount;
  onChangePassword: (currentPassword: string, newPassword: string) => { success: boolean; message: string; };
  onUpdateProfilePicture: (photoUrl: string) => void;
  onUpdateClassName: (className: string) => void;
}

const Profile: FC<ProfileProps> = ({ currentUser, onChangePassword, onUpdateProfilePicture, onUpdateClassName }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedClass, setSelectedClass] = useState(currentUser.className || '');
  const [classUpdateSuccess, setClassUpdateSuccess] = useState('');
  const navigate = ReactRouterDOM.useNavigate();

  const isStudent = currentUser.role !== 'admin';
  const nim = isStudent ? currentUser.username.split('@')[0] : 'ADMIN';
  const studentName = isStudent ? STUDENT_DATA[nim] || 'Nama Tidak Ditemukan' : 'Administrator';
  
  const classOptions = useMemo(() => {
    const classes = new Set<string>();
    SCHEDULE.forEach(item => {
        const code = item.courseCode;
        const prefix = code.match(/^SK[0-9]+/)?.[0];
        if (!prefix) return;

        const suffixes = code.substring(prefix.length);
        if (suffixes.length > 1 && suffixes.toUpperCase() === suffixes) { // check if suffixes are all caps like ABC
            suffixes.split('').forEach(suffix => {
                classes.add(prefix + suffix);
            });
        } else {
            classes.add(code);
        }
    });
    return Array.from(classes).sort();
  }, []);

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword.length < 6) {
      setError('Password baru minimal harus 6 karakter.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Password baru dan konfirmasi tidak cocok.');
      return;
    }

    const result = onChangePassword(currentPassword, newPassword);
    if (result.success) {
      setSuccess(result.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setError(result.message);
    }
  };
  
  const handleClassUpdate = () => {
    onUpdateClassName(selectedClass);
    setClassUpdateSuccess('Kelas berhasil diperbarui.');
    setTimeout(() => setClassUpdateSuccess(''), 3000);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
            onUpdateProfilePicture(reader.result as string);
        };
        reader.readAsDataURL(file);
    } else {
      // Consider adding a user-facing error message here
    }
  };
  
  const resetPasswordForm = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setSuccess('');
  }

  const handleTabChange = (tab: string) => {
      setActiveTab(tab);
      // Reset forms when switching tabs to avoid showing old success/error messages
      resetPasswordForm();
      setClassUpdateSuccess('');
  }


  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 mb-6 text-brand-secondary hover:text-brand-primary font-semibold transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>

      <div>
        <div className="mb-6 border-b border-gray-200">
            <nav className="-mb-px flex space-x-4 sm:space-x-6" aria-label="Tabs">
                <button
                    onClick={() => handleTabChange('profile')}
                    className={`${
                        activeTab === 'profile'
                        ? 'border-brand-primary text-brand-primary'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-base sm:text-lg transition-colors focus:outline-none`}
                >
                    Profil
                </button>
                <button
                    onClick={() => handleTabChange('password')}
                    className={`${
                        activeTab === 'password'
                        ? 'border-brand-primary text-brand-primary'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-base sm:text-lg transition-colors focus:outline-none`}
                >
                    Ganti Password
                </button>
            </nav>
        </div>

        <div>
            {activeTab === 'profile' && (
                 <Card>
                    <div className="p-4 sm:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative w-32 h-32 sm:w-40 sm:h-40 bg-gray-200 rounded-full overflow-hidden ring-4 ring-brand-accent mb-4">
                                    {currentUser.photoUrl ? (
                                    <img src={currentUser.photoUrl} alt="User Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                        <User size={80} className="text-gray-500" />
                                    </div>
                                    )}
                                    <label htmlFor="photo-upload" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-50 transition-opacity duration-300 cursor-pointer text-white opacity-0 hover:opacity-100" title="Ganti foto profil">
                                        <Camera size={32} />
                                        <input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                    </label>
                                </div>
                                <p className="text-sm text-gray-500 px-4">Arahkan kursor atau ketuk untuk mengganti foto.</p>
                            </div>

                            <div className="md:col-span-2 space-y-6">
                                <div className="flex items-center">
                                    <User size={24} className="text-brand-secondary mr-4" />
                                    <div>
                                        <p className="text-sm text-gray-500">Nama Lengkap</p>
                                        <p className="font-semibold text-gray-800 text-lg">{studentName}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    {isStudent ? <Award size={24} className="text-brand-secondary mr-4" /> : <Shield size={24} className="text-brand-secondary mr-4" />}
                                    <div>
                                        <p className="text-sm text-gray-500">{isStudent ? 'NIM' : 'Role'}</p>
                                        <p className="font-semibold text-gray-800 text-lg">{nim}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Mail size={24} className="text-brand-secondary mr-4" />
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-semibold text-gray-800 text-sm break-all">{currentUser.username}</p>
                                    </div>
                                </div>
                                {isStudent && (
                                  <>
                                    <div className="flex items-center">
                                      <User size={24} className="text-brand-secondary mr-4" />
                                       <div>
                                        <p className="text-sm text-gray-500">Jurusan</p>
                                        <p className="font-semibold text-gray-800 text-lg">Sistem Komputer</p>
                                      </div>
                                    </div>
                                    <div className="flex items-start">
                                        <BookCopy size={24} className="text-brand-secondary mr-4 flex-shrink-0 mt-1" />
                                        <div className="flex-1">
                                            <label htmlFor="class-select" className="text-sm text-gray-500">Kelas</label>
                                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mt-1">
                                                <select
                                                    id="class-select"
                                                    value={selectedClass}
                                                    onChange={(e) => setSelectedClass(e.target.value)}
                                                    className="block w-full max-w-xs px-3 py-2 border border-gray-300 bg-slate-50 rounded-md placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                                >
                                                    <option value="">-- Pilih Kelas --</option>
                                                    {classOptions.map(className => (
                                                        <option key={className} value={className}>{className}</option>
                                                    ))}
                                                </select>
                                                {selectedClass !== (currentUser.className || '') && (
                                                    <button
                                                        onClick={handleClassUpdate}
                                                        className="p-2 bg-brand-secondary text-white rounded-md hover:bg-brand-primary transition-colors flex items-center justify-center gap-2"
                                                        aria-label="Simpan kelas"
                                                    >
                                                        <Save size={20} /> <span className="sm:hidden">Simpan Kelas</span>
                                                    </button>
                                                )}
                                            </div>
                                            {classUpdateSuccess && <p className="text-sm text-green-600 mt-2">{classUpdateSuccess}</p>}
                                        </div>
                                    </div>
                                  </>
                                )}
                            </div>
                        </div>
                    </div>
                </Card>
            )}

            {activeTab === 'password' && (
                 <Card>
                    <div className="p-4 sm:p-8 border-b">
                       <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Ganti Password</h2>
                       <p className="mt-1 text-gray-600">Pastikan untuk menggunakan password yang kuat dan unik.</p>
                    </div>
                    <form onSubmit={handlePasswordSubmit} className="p-4 sm:p-8 space-y-6">
                      <div className="space-y-4">
                         <div>
                            <label htmlFor="current-password" aria-hidden="true" className="block text-sm font-medium text-gray-700 mb-1">
                              Password Saat Ini
                            </label>
                             <div className="relative">
                              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                  <KeyRound className="h-5 w-5 text-slate-400" />
                              </div>
                              <input
                                id="current-password"
                                type="password"
                                required
                                className="appearance-none block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 rounded-md placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                placeholder="Masukkan password Anda saat ini"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="new-password" aria-hidden="true" className="block text-sm font-medium text-gray-700 mb-1">
                              Password Baru
                            </label>
                             <div className="relative">
                              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                  <KeyRound className="h-5 w-5 text-slate-400" />
                              </div>
                              <input
                                id="new-password"
                                type="password"
                                required
                                className="appearance-none block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 rounded-md placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                placeholder="Minimal 6 karakter"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="confirm-password" aria-hidden="true" className="block text-sm font-medium text-gray-700 mb-1">
                              Konfirmasi Password Baru
                            </label>
                             <div className="relative">
                              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                  <KeyRound className="h-5 w-5 text-slate-400" />
                              </div>
                              <input
                                id="confirm-password"
                                type="password"
                                required
                                className="appearance-none block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 rounded-md placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                placeholder="Ulangi password baru Anda"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                              />
                            </div>
                          </div>
                      </div>
                      {error && (
                          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-md" role="alert">
                            {error}
                          </div>
                      )}
                      {success && (
                          <div className="p-3 text-sm text-green-700 bg-green-100 rounded-md" role="alert">
                            {success}
                          </div>
                      )}
                      <div className="flex justify-end">
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 justify-center py-3 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-brand-secondary hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-colors"
                          >
                            <Save size={18} />
                            Simpan Perubahan
                          </button>
                      </div>
                    </form>
                  </Card>
            )}
        </div>
      </div>
    </div>
  );
};

export default Profile;