import { useState } from 'react';

interface PasswordGateProps {
  children: React.ReactNode;
}

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'inaara2024';

export default function PasswordGate({ children }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('admin_auth') === 'true';
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
    } else {
      setError('Incorrect password');
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="bg-white p-10 rounded-2xl max-w-md w-full" style={{ boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)' }}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#EEF2FF' }}>
            <svg className="w-8 h-8" style={{ color: '#6366F1' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>Admin Access</h1>
          <p className="mt-2" style={{ color: '#6B7280' }}>Enter password to view leads</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 rounded-lg text-sm" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626' }}>
              {error}
            </div>
          )}

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3.5 rounded-xl border transition-colors mb-4 outline-none"
            style={{ borderColor: '#9CA3AF' }}
            onFocus={(e) => e.target.style.borderColor = '#6366F1'}
            onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
            placeholder="Enter admin password"
            autoFocus
          />

          <button
            type="submit"
            className="w-full text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: '#6366F1' }}
          >
            Access Dashboard
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: '#6B7280' }}>
          <a href="/" className="hover:underline" style={{ color: '#6366F1' }}>Back to landing page</a>
        </p>
      </div>
    </div>
  );
}
