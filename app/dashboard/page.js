'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardNavbar from '../components/DashboardNavbar';
import DashboardSidebar from '../components/DashboardSidebar';
import MarketingPlanGenerator from '../components/MarketingPlanGenerator';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState('generate-plans');
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5F6F8] to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#0A66C2] mx-auto mb-4"></div>
          <p className="text-xl text-[#1E3A8A]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'generate-plans':
        return (
          <div className="p-8">
            <h2 className="text-3xl font-bold text-[#0A66C2] mb-6">Generate Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-[#38BDF8] to-[#0A66C2] p-6 rounded-lg text-white">
                <h3 className="text-xl font-semibold mb-3">Marketing Plan</h3>
                <p className="text-sm opacity-90 mb-4">AI-driven marketing strategies</p>
                <button
                  onClick={() => setActiveSection('marketing-plan')}
                  className="bg-white text-[#0A66C2] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Generate
                </button>
              </div>
              <div className="bg-gradient-to-br from-[#14B8A6] to-[#0A66C2] p-6 rounded-lg text-white">
                <h3 className="text-xl font-semibold mb-3">Sales Plan</h3>
                <p className="text-sm opacity-90 mb-4">Optimized sales strategies</p>
                <button className="bg-white text-[#0A66C2] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Coming Soon
                </button>
              </div>
              <div className="bg-gradient-to-br from-[#0A66C2] to-[#1E3A8A] p-6 rounded-lg text-white">
                <h3 className="text-xl font-semibold mb-3">Growth Plan</h3>
                <p className="text-sm opacity-90 mb-4">Comprehensive growth strategies</p>
                <button className="bg-white text-[#0A66C2] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        );
      case 'marketing-plan':
        return (
          <div className="p-8">
            <div className="mb-6">
              <button
                onClick={() => setActiveSection('generate-plans')}
                className="flex items-center text-[#6B7280] hover:text-[#0A66C2] transition-colors mb-4"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Generate Plans
              </button>
            </div>
            <MarketingPlanGenerator />
          </div>
        );
      case 'ai-agents':
        return (
          <div className="p-8">
            <h2 className="text-3xl font-bold text-[#0A66C2] mb-6">AI Agents</h2>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <p className="text-[#6B7280]">Manage your AI agents here. Coming soon!</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#F5F6F8] to-white">
      <DashboardSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="flex-1 flex flex-col">
        <DashboardNavbar />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
