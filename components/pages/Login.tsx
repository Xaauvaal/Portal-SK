import { useState, FC, FormEvent } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { GraduationCap, LogIn, User, KeyRound, UserPlus, Shield } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, password: string) => { success: boolean; message: string };
  onCreateAccount: (username: string, password: string) => { success: boolean; message: string };
}

const Login: FC<LoginProps> = ({ onLogin, onCreateAccount }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoginView, setIsLoginView] = useState(true);
  const [loginMode, setLoginMode] = useState<'student' | 'admin'>('student');
  const navigate = ReactRouterDOM.useNavigate();

  const resetForm = () => {
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setError('');
      // Keep success message on toggle
  };

  const handleModeChange = (mode: 'student' | 'admin') => {
      setLoginMode(mode);
      setIsLoginView(true); // Always switch to login view when changing mode
      resetForm();
      setSuccess('');
  }

  const toggleView = () => {
      setIsLoginView(!isLoginView);
      resetForm();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isLoginView) {
        const result = onLogin(username, password);
        if (result.success) {
          navigate('/', { replace: true });
        } else {
          setError(result.message);
        }
    } else { // Create Account View (only for students)
        if (password.length < 6) {
            setError('Password minimal harus 6 karakter.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Password dan konfirmasi password tidak cocok.');
            return;
        }
        const result = onCreateAccount(username, password);
        if (result.success) {
            setSuccess(result.message);
            setIsLoginView(true); // Switch to login view on success
            resetForm();
        } else {
            setError(result.message);
        }
    }
  };
  
  const isStudentMode = loginMode === 'student';

  return (
    <div className="flex items-center justify-center min-h-screen bg-brand-light">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-lg">
        <div className="text-center">
            <div className="inline-block p-4 bg-brand-primary rounded-full mb-4">
                 <GraduationCap size={40} className="text-white"/>
            </div>
          <h1 className="text-3xl font-bold text-brand-primary">
            {isLoginView ? `Portal ${isStudentMode ? 'Mahasiswa' : 'Admin'}` : 'Buat Akun Baru'}
          </h1>
          <p className="mt-2 text-slate-600">
            {isLoginView ? 'Silakan login untuk melanjutkan' : 'Daftar untuk mengakses portal'}
          </p>
        </div>
        
        <div className="flex p-1 bg-brand-light rounded-lg">
            <button 
                onClick={() => handleModeChange('student')}
                className={`w-full py-2.5 text-sm font-semibold leading-5 rounded-md transition-colors duration-200
                  ${isStudentMode ? 'bg-brand-primary text-white shadow' : 'text-brand-secondary hover:bg-white/80'}`}
            >
                Mahasiswa
            </button>
             <button 
                onClick={() => handleModeChange('admin')}
                className={`w-full py-2.5 text-sm font-semibold leading-5 rounded-md transition-colors duration-200
                  ${!isStudentMode ? 'bg-brand-primary text-white shadow' : 'text-brand-secondary hover:bg-white/80'}`}
            >
                Admin
            </button>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                {isStudentMode ? 'Email (@student.unsri.ac.id)' : 'Email Admin'}
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <User className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary focus:z-10 sm:text-sm rounded-t-md"
                  placeholder={isStudentMode ? 'Email (@student.unsri.ac.id)' : 'Email Admin'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" aria-hidden="true" className="sr-only">
                Password
              </label>
               <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <KeyRound className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isLoginView ? 'current-password' : 'new-password'}
                  required
                  className={`appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary focus:z-10 sm:text-sm ${isLoginView || !isStudentMode ? 'rounded-b-md' : ''}`}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {!isLoginView && isStudentMode && (
                <div>
                  <label htmlFor="confirm-password" aria-hidden="true" className="sr-only">
                    Konfirmasi Password
                  </label>
                   <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <KeyRound className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <input
                      id="confirm-password"
                      name="confirm-password"
                      type="password"
                      autoComplete="new-password"
                      required
                      className="appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-slate-50 placeholder-slate-500 text-slate-800 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary focus:z-10 sm:text-sm rounded-b-md"
                      placeholder="Konfirmasi Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>
            )}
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

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-secondary hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-colors"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                {isLoginView ? (
                    isStudentMode ? <LogIn className="h-5 w-5 text-brand-accent group-hover:text-brand-light" /> : <Shield className="h-5 w-5 text-brand-accent group-hover:text-brand-light" />
                ) : (
                    <UserPlus className="h-5 w-5 text-brand-accent group-hover:text-brand-light" />
                )}
              </span>
              {isLoginView ? 'Login' : 'Buat Akun'}
            </button>
          </div>
        </form>
         {isStudentMode && (
             <p className="mt-2 text-center text-sm text-slate-600">
                {isLoginView ? 'Belum punya akun?' : 'Sudah punya akun?'}
                <button onClick={toggleView} className="font-medium text-brand-secondary hover:text-brand-primary ml-1">
                  {isLoginView ? 'Buat akun' : 'Login'}
                </button>
            </p>
         )}
      </div>
    </div>
  );
};

export default Login;