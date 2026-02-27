'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Calendar,
  MessageSquare,
  CheckCircle,
  XCircle,
  ChevronRight,
} from 'lucide-react';
import { discussions } from '@/lib/data';
import CategoryBadge, { categoryConfig } from '@/components/shared/CategoryBadge';
import StatusBadge from '@/components/shared/StatusBadge';
import UserAvatar from '@/components/shared/UserAvatar';

type Discussion = (typeof discussions)[number];

const TABS = ['All', 'Open', 'Ready', 'Failed', 'Converted'] as const;

function SupportDots({ count, required }: { count: number; required: number }) {
  const filled = Math.min(count, required);
  const extra = Math.max(0, count - required);
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs">👍</span>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: required }, (_, i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: i < filled ? '#10B981' : '#E5E7EB' }}
          />
        ))}
      </div>
      <span className="text-xs text-[#6B7280]">
        {count}/{required}
        {extra > 0 && <span className="text-[#10B981] ml-0.5">+{extra}</span>}
      </span>
    </div>
  );
}

function DiscussionCard({ d }: { d: Discussion }) {
  const catCfg = categoryConfig[d.category] ?? { bg: '#F5F5F5', text: '#6B7280', label: d.category };

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="p-6">
        {/* Top row: category + status badges */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <span
            className="px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0"
            style={{ backgroundColor: catCfg.bg, color: catCfg.text }}
          >
            {catCfg.label}
          </span>
          <StatusBadge status={d.status} />
        </div>

        {/* Title */}
        <h3 className="text-[17px] font-bold text-[#1A1A1A] leading-snug mb-3">{d.title}</h3>

        {/* Author row */}
        <div className="flex items-center gap-2 mb-4">
          <UserAvatar initials={d.authorAvatar} size="sm" />
          <span className="text-sm text-[#6B7280]">
            {d.authorName}
            <span className="mx-1.5 text-[#D1D5DB]">•</span>
            {d.createdAt}
          </span>
        </div>

        {/* Description preview */}
        <p className="text-sm text-[#6B7280] leading-relaxed line-clamp-2 mb-5">
          {d.description}
        </p>

        {/* Bottom row */}
        <div className="flex items-center gap-4 flex-wrap">
          {/* Deadline */}
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Calendar size={13} />
            <span>{d.deadlineLabel}</span>
            {d.daysRemaining > 0 ? (
              <span className="text-[#F59E0B]">({d.daysRemaining} days remaining)</span>
            ) : d.daysRemaining === 0 ? (
              <span className="text-[#DC4D64]">(Today)</span>
            ) : (
              <span className="text-[#9CA3AF]">(Deadline passed)</span>
            )}
          </div>

          {/* Support dots */}
          <SupportDots count={d.supportCount} required={d.minSupport} />

          {/* Comments */}
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <MessageSquare size={13} />
            {d.comments.length} comments
          </div>

          {/* View button */}
          <div className="ml-auto">
            <Link
              href={`/portal/discussions/${d.id}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#DC4D64] border border-[#DC4D64] px-3 py-1.5 rounded-xl hover:bg-[#FDF2F4] transition-colors"
            >
              View Discussion <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Status banner */}
      {d.status === 'ready' && (
        <div className="px-6 py-2.5 bg-[#F0FDF4] border-t border-[#D1FAE5] flex items-center gap-2 text-sm text-[#15803D] font-medium">
          <CheckCircle size={14} className="flex-shrink-0" />
          Consensus reached — Ready for Proposal
        </div>
      )}
      {d.status === 'failed' && (
        <div className="px-6 py-2.5 bg-[#FEF2F2] border-t border-[#FECACA] flex items-center gap-2 text-sm text-[#DC2626] font-medium">
          <XCircle size={14} className="flex-shrink-0" />
          Did not reach consensus
        </div>
      )}
    </div>
  );
}

export default function DiscussionsPage() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = discussions.filter((d) => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    let matchTab = true;
    if (activeTab === 'Open') matchTab = d.status === 'open';
    else if (activeTab === 'Ready') matchTab = d.status === 'ready';
    else if (activeTab === 'Failed') matchTab = d.status === 'failed';
    else if (activeTab === 'Converted') matchTab = d.proposalId !== null;
    return matchSearch && matchTab;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1A1A1A]">Discussions</h2>
        <Link
          href="/portal/discussions/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors"
        >
          <Plus size={16} />
          New Discussion
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-0 border-b border-[#E5E7EB]">
        {TABS.map((tab) => {
          const count =
            tab === 'All'
              ? discussions.length
              : tab === 'Converted'
              ? discussions.filter((d) => d.proposalId !== null).length
              : discussions.filter((d) => d.status === tab.toLowerCase()).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-[#DC4D64] text-[#DC4D64]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
            >
              {tab}
              <span
                className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab ? 'bg-[#FDF2F4] text-[#DC4D64]' : 'bg-[#F5F5F5] text-[#9CA3AF]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
        <input
          type="text"
          placeholder="Search discussions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-11 pl-11 pr-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all bg-white"
        />
      </div>

      {/* Discussion cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((d) => (
            <DiscussionCard key={d.id} d={d} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <MessageSquare size={32} className="mx-auto mb-3 text-[#E5E7EB]" />
          <p className="text-[#6B7280] text-sm">No discussions found</p>
        </div>
      )}
    </div>
  );
}
