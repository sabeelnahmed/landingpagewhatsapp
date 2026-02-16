import { useEffect, useState } from 'react';
import { getLeads } from '../lib/supabase';
import type { Lead } from '../types';
import PasswordGate from './PasswordGate';

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    setIsLoading(true);
    const data = await getLeads();
    setLeads(data);
    setIsLoading(false);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Phone', 'Email', 'Challenge', 'Submitted At'];
    const rows = leads.map(lead => [
      lead.name,
      lead.phone,
      lead.email,
      lead.challenge,
      lead.created_at ? new Date(lead.created_at).toLocaleString() : ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `inaara-leads-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    window.location.reload();
  };

  return (
    <PasswordGate>
      <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
        {/* Header */}
        <header className="bg-white" style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>inaara Admin</h1>
                <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: '#EEF2FF', color: '#6366F1' }}>
                  {leads.length} Leads
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={exportToCSV}
                  disabled={leads.length === 0}
                  className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-lg transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  style={{ backgroundColor: '#10B981' }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Export CSV
                </button>
                <button
                  onClick={handleLogout}
                  className="transition-colors cursor-pointer"
                  style={{ color: '#6B7280' }}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="animate-spin h-8 w-8" style={{ color: '#6366F1' }} viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : leads.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#F3F4F6' }}>
                <svg className="w-8 h-8" style={{ color: '#9CA3AF' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#1F2937' }}>No leads yet</h3>
              <p style={{ color: '#6B7280' }}>When someone fills out the form, they'll appear here.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #F3F4F6' }}>
                      <th className="text-left px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Name</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Phone</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Email</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Challenge</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr
                        key={lead.id || index}
                        className="transition-colors"
                        style={{ borderBottom: '1px solid #F9FAFB' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <td className="px-6 py-4">
                          <span className="font-medium" style={{ color: '#1F2937' }}>{lead.name}</span>
                        </td>
                        <td className="px-6 py-4">
                          <a
                            href={`tel:${lead.phone}`}
                            className="hover:underline"
                            style={{ color: '#6366F1' }}
                          >
                            {lead.phone}
                          </a>
                        </td>
                        <td className="px-6 py-4">
                          <a
                            href={`mailto:${lead.email}`}
                            className="hover:underline"
                            style={{ color: '#6366F1' }}
                          >
                            {lead.email}
                          </a>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#EEF2FF', color: '#6366F1' }}>
                            {lead.challenge}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                          {lead.created_at
                            ? new Date(lead.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })
                            : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          {leads.length > 0 && (
            <div className="mt-8 grid sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
                <p className="text-sm" style={{ color: '#6B7280' }}>Total Leads</p>
                <p className="text-3xl font-bold mt-1" style={{ color: '#1F2937' }}>{leads.length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
                <p className="text-sm" style={{ color: '#6B7280' }}>Spots Remaining</p>
                <p className="text-3xl font-bold mt-1" style={{ color: '#10B981' }}>{Math.max(0, 30 - leads.length)}</p>
              </div>
              <div className="bg-white p-6 rounded-xl" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
                <p className="text-sm" style={{ color: '#6B7280' }}>Top Challenge</p>
                <p className="text-lg font-semibold mt-1" style={{ color: '#1F2937' }}>
                  {leads.length > 0
                    ? Object.entries(
                        leads.reduce((acc, lead) => {
                          acc[lead.challenge] = (acc[lead.challenge] || 0) + 1;
                          return acc;
                        }, {} as Record<string, number>)
                      ).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'
                    : '-'}
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </PasswordGate>
  );
}
