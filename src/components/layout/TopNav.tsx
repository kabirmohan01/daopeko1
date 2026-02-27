'use client';

import { usePathname } from 'next/navigation';
import { Bell, ChevronDown } from 'lucide-react';

const pageTitles: Record<string, string> = {
  '/portal/dashboard': 'Dashboard',
  '/portal/discussions': 'Discussions',
  '/portal/proposals': 'Proposals',
  '/portal/profile': 'My Profile',
};

function getTitle(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  for (const [key, title] of Object.entries(pageTitles)) {
    if (pathname.startsWith(key + '/')) return title;
  }
  return 'Portal';
}

export default function TopNav() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="h-16 flex-shrink-0 bg-white border-b border-[#E5E7EB] sticky top-0 z-40 flex items-center px-6 justify-between">
      {/* Page title */}
      <h1 className="text-lg font-semibold text-[#1A1A1A]">{title}</h1>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* BOLG balance */}
        <div className="px-3.5 py-1.5 rounded-xl border border-[#DC4D64] text-[#DC4D64] text-sm font-semibold">
          50,000 BOLG
        </div>

        {/* Role badge */}
        <div className="px-3 py-1.5 rounded-full bg-[#DC4D64] text-white text-xs font-semibold">
          Governor
        </div>

        {/* Notification bell */}
        <div className="relative">
          <button className="w-9 h-9 rounded-xl flex items-center justify-center text-[#6B7280] hover:bg-[#F5F5F5] transition-colors">
            <Bell size={17} />
          </button>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC4D64]" />
        </div>

        {/* Avatar + name */}
        <div className="flex items-center gap-2 pl-1 cursor-pointer group">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ backgroundColor: '#DC4D64' }}
          >
            AA
          </div>
          <span className="text-sm font-medium text-[#1A1A1A] hidden lg:block">
            Ahmed Al Mansouri
          </span>
          <ChevronDown size={14} className="text-[#9CA3AF] hidden lg:block" />
        </div>
      </div>
    </header>
  );
}
