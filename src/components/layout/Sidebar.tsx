'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  User,
  Settings,
  LogOut,
} from 'lucide-react';

const navLinks = [
  { label: 'Dashboard', href: '/portal/dashboard', icon: LayoutDashboard },
  { label: 'Discussions', href: '/portal/discussions', icon: MessageSquare },
  { label: 'Proposals', href: '/portal/proposals', icon: FileText },
  { label: 'My Profile', href: '/portal/profile', icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="w-[240px] flex-shrink-0 h-screen bg-white border-r border-[#E5E7EB] flex flex-col">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: '#DC4D64' }}
          >
            B
          </div>
          <div>
            <div className="font-semibold text-[#1A1A1A] text-sm leading-tight">Bank of Bolias</div>
            <div className="text-[10px] text-[#9CA3AF] leading-tight">DAO Portal</div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navLinks.map(({ label, href, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== '/portal/dashboard' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#FDF2F4] text-[#DC4D64]'
                  : 'text-[#6B7280] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]'
              }`}
            >
              <Icon
                size={17}
                className={active ? 'text-[#DC4D64]' : 'text-[#9CA3AF]'}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-[#E5E7EB] space-y-0.5">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-[#F5F5F5] hover:text-[#1A1A1A] transition-colors">
          <Settings size={17} className="text-[#9CA3AF]" />
          Settings
        </button>
        <button
          onClick={() => router.push('/')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-[#F5F5F5] hover:text-[#1A1A1A] transition-colors"
        >
          <LogOut size={17} className="text-[#9CA3AF]" />
          Logout
        </button>
      </div>
    </aside>
  );
}
