'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardSidebar({ activeSection, setActiveSection }) {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setUserEmail(JSON.parse(user).email);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <div className="w-64 bg-white shadow-md h-screen flex flex-col">
      {/* Brand Name */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/dashboard" className="text-3xl font-bold text-[#0A66C2]">
          CEOIT
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-grow p-6 space-y-4">
        <button
          onClick={() => setActiveSection('generate-plans')}
          className={`w-full flex items-center p-3 rounded-lg text-lg font-medium transition-colors ${
            activeSection === 'generate-plans'
              ? 'bg-[#E0F2FE] text-[#0A66C2]'
              : 'text-[#6B7280] hover:bg-gray-100'
          }`}
        >
          <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          Generate Plans
        </button>
        <button
          onClick={() => setActiveSection('ai-agents')}
          className={`w-full flex items-center p-3 rounded-lg text-lg font-medium transition-colors ${
            activeSection === 'ai-agents'
              ? 'bg-[#E0F2FE] text-[#0A66C2]'
              : 'text-[#6B7280] hover:bg-gray-100'
          }`}
        >
          <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          AI Agents
        </button>
      </nav>

      {/* User Info and Logout */}
      <div className="p-6 border-t border-gray-200 space-y-4">
        {userEmail && (
          <div className="text-sm text-[#6B7280] truncate">
            Logged in as: <span className="font-semibold text-[#1E3A8A]">{userEmail}</span>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center p-3 rounded-lg text-lg font-medium text-white bg-red-500 hover:bg-red-600 transition-colors shadow-sm"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          Logout
        </button>
      </div>
    </div>
  );
}
