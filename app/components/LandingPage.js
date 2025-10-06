'use client';

import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F5F6F8] to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0A66C2] mb-8 leading-tight">
            Smart AI Agents to Grow Your Business
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-[#6B7280] max-w-4xl mx-auto leading-relaxed mb-12">
            Unlock the power of AI-driven strategies designed to boost sales, optimize marketing, and accelerate growth.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center items-center">
            <Link
              href="/signup"
              className="bg-[#0A66C2] hover:bg-[#1E3A8A] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="w-12 h-12 bg-[#38BDF8] rounded-lg flex items-center justify-center mb-6">
              {/* Icon for Marketing Automation */}
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-4">Marketing Automation</h3>
            <p className="text-[#6B7280] text-base">Automate campaigns, personalize customer journeys, and optimize ad spend with intelligent AI.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="w-12 h-12 bg-[#14B8A6] rounded-lg flex items-center justify-center mb-6">
              {/* Icon for Sales Optimization */}
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-4">Sales Optimization</h3>
            <p className="text-[#6B7280] text-base">Boost conversion rates, streamline lead management, and predict sales trends with AI-driven insights.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="w-12 h-12 bg-[#0A66C2] rounded-lg flex items-center justify-center mb-6">
              {/* Icon for Growth Analytics */}
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-4">Growth Analytics</h3>
            <p className="text-[#6B7280] text-base">Gain deep insights into business performance, identify growth opportunities, and make data-driven decisions.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
