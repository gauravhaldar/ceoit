'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-[#0A66C2] hover:text-[#1E3A8A] transition-colors">
              CEOIT
            </Link>
          </div>

          {/* Get Started Button */}
          <div className="flex-shrink-0">
            <Link
              href="/signup"
              className="bg-[#0A66C2] hover:bg-[#1E3A8A] text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
