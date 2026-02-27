'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Clock,
  CheckCircle,
  Users,
  ChevronRight,
  Settings,
  FileText,
} from 'lucide-react';
import { proposals } from '@/lib/data';
import CategoryBadge from '@/components/shared/CategoryBadge';
import StatusBadge from '@/components/shared/StatusBadge';
import UserAvatar from '@/components/shared/UserAvatar';

type Proposal = (typeof proposals)[number];

const TABS = ['All', 'Active', 'Passed', 'Failed', 'Executed'] as const;

function ExecutionTypeBadge({ type, label }: { type: string; label: string }) {
  if (type === 'backend_config') {
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 flex items-center gap-1 flex-shrink-0">
        <Settings size={10} strokeWidth={2} />
        {label}
      </span>
    );
  }
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 flex items-center gap-1 flex-shrink-0">
      ⬡ {label}
    </span>
  );
}

function VoteBar({
  label,
  percent,
  votes,
  color,
}: {
  label: string;
  percent: number;
  votes: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-xs text-[#6B7280] w-14 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-medium w-7 text-right flex-shrink-0" style={{ color }}>
        {percent}%
      </span>
      <span className="text-xs text-[#9CA3AF] w-14 flex-shrink-0">{votes} votes</span>
    </div>
  );
}

function ProposalCard({ proposal }: { proposal: Proposal }) {
  const { status } = proposal;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {/* Top row: number + category + execution type + status badge */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono text-[#9CA3AF]">{proposal.number}</span>
          <CategoryBadge category={proposal.category} />
          <ExecutionTypeBadge type={proposal.executionType} label={proposal.executionTypeLabel} />
        </div>
        <div className="flex-shrink-0">
          <StatusBadge status={proposal.status} />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-[17px] font-bold text-[#1A1A1A] leading-snug mb-2">{proposal.title}</h3>

      {/* Author + linked discussion */}
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        <UserAvatar initials={proposal.authorAvatar} size="sm" />
        <span className="text-sm text-[#6B7280]">
          {proposal.authorName}
          <span className="mx-1.5 text-[#D1D5DB]">•</span>
          {proposal.createdAt}
          {proposal.discussionId && (
            <>
              <span className="mx-1.5 text-[#D1D5DB]">·</span>
              Linked to:{' '}
              <Link
                href={`/portal/discussions/${proposal.discussionId}`}
                className="text-[#DC4D64] hover:underline"
              >
                {proposal.discussionTitle} ↗
              </Link>
            </>
          )}
        </span>
      </div>

      {/* Vote bars */}
      <div className="space-y-2 mb-4">
        <VoteBar label="FOR" percent={proposal.forPercent} votes={proposal.forVotes} color="#10B981" />
        <VoteBar label="AGAINST" percent={proposal.againstPercent} votes={proposal.againstVotes} color="#DC4D64" />
        <VoteBar label="ABSTAIN" percent={proposal.abstainPercent} votes={proposal.abstainVotes} color="#9CA3AF" />
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB] gap-3 flex-wrap">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Quorum */}
          <span className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Users size={12} />
            {proposal.totalVotes} / {proposal.quorumRequired} quorum
            {proposal.quorumReached && (
              <CheckCircle size={12} className="text-[#10B981]" />
            )}
          </span>

          {/* Time info */}
          {status === 'active' && (
            <span className="flex items-center gap-1 text-xs text-[#F59E0B] font-medium">
              <Clock size={12} />
              {proposal.daysRemaining} days remaining
            </span>
          )}
          {status === 'passed' && (
            <span className="text-xs text-[#10B981] font-medium">
              ✓ Passed {proposal.votingEnd} — Execution available {proposal.executionAvailableAt}
            </span>
          )}
          {status === 'executed' && (
            <span className="text-xs text-[#10B981] font-medium">
              ✓ Executed {proposal.executionAvailableAt}
            </span>
          )}
        </div>

        <Link
          href={`/portal/proposals/${proposal.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#DC4D64] border border-[#DC4D64] px-3 py-1.5 rounded-xl hover:bg-[#FDF2F4] transition-colors flex-shrink-0"
        >
          View &amp; Vote <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function ProposalsPage() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = proposals.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    let matchTab = true;
    if (activeTab === 'Active') matchTab = p.status === 'active';
    else if (activeTab === 'Passed') matchTab = p.status === 'passed';
    else if (activeTab === 'Failed') matchTab = p.status === 'failed';
    else if (activeTab === 'Executed') matchTab = p.status === 'executed';
    return matchSearch && matchTab;
  });

  const tabCounts: Record<string, number> = {
    All: proposals.length,
    Active: proposals.filter((p) => p.status === 'active').length,
    Passed: proposals.filter((p) => p.status === 'passed').length,
    Failed: proposals.filter((p) => p.status === 'failed').length,
    Executed: proposals.filter((p) => p.status === 'executed').length,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1A1A1A]">Proposals</h2>
        <Link
          href="/portal/proposals/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors"
        >
          <Plus size={16} />
          New Proposal
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-0 border-b border-[#E5E7EB]">
        {TABS.map((tab) => (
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
                activeTab === tab
                  ? 'bg-[#FDF2F4] text-[#DC4D64]'
                  : 'bg-[#F5F5F5] text-[#9CA3AF]'
              }`}
            >
              {tabCounts[tab]}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
        <input
          type="text"
          placeholder="Search proposals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-11 pl-11 pr-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all bg-white"
        />
      </div>

      {/* Proposal cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((p) => (
            <ProposalCard key={p.id} proposal={p} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <FileText size={32} className="mx-auto mb-3 text-[#E5E7EB]" />
          <p className="font-medium text-[#1A1A1A] mb-1">No proposals found</p>
          <p className="text-sm text-[#6B7280]">Try a different filter or search term</p>
        </div>
      )}
    </div>
  );
}
