'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Wallet, Shield } from 'lucide-react';
import { currentUser, proposals, discussions, myVotes } from '@/lib/data';
import StatusBadge from '@/components/shared/StatusBadge';
import CategoryBadge from '@/components/shared/CategoryBadge';

const TABS = ['My Votes', 'My Proposals', 'My Discussions', 'Account'] as const;

function ChoiceBadge({ choice }: { choice: string }) {
  const cfg: Record<string, { bg: string; text: string }> = {
    for: { bg: '#F0FDF4', text: '#15803D' },
    against: { bg: '#FEF2F2', text: '#DC2626' },
    abstain: { bg: '#F5F5F5', text: '#6B7280' },
  };
  const c = cfg[choice] ?? cfg.abstain;
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-bold uppercase"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      {choice}
    </span>
  );
}

function VoteBar({ label, percent, color }: { label: string; percent: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] text-[#6B7280] w-12 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: color }} />
      </div>
      <span className="text-[11px] text-[#9CA3AF] w-6 text-right">{percent}%</span>
    </div>
  );
}

const myProposals = proposals.filter((p) => p.authorId === currentUser.id);
const myDiscussions = discussions.filter((d) => d.authorId === currentUser.id);

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<string>('My Votes');
  const [walletConnected, setWalletConnected] = useState(false);

  const stats = [
    { label: 'Votes Cast', value: currentUser.votesCast },
    { label: 'Proposals Created', value: currentUser.proposalsCreated },
    { label: 'Discussions Started', value: currentUser.discussionsStarted },
    { label: 'Comments Made', value: currentUser.commentsMade },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* ── Profile header card ── */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-start gap-5">
          {/* Large avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
            style={{ backgroundColor: '#DC4D64' }}
          >
            AA
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">{currentUser.name}</h2>
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#DC4D64] text-white capitalize">
                {currentUser.role}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold border border-[#DC4D64] text-[#DC4D64]">
                {currentUser.bolgTokens.toLocaleString()} BOLG
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-[#6B7280] flex-wrap">
              <span>{currentUser.email}</span>
              <span className="text-[#D1D5DB]">·</span>
              <span>Member since {currentUser.memberSince}</span>
              <span className="text-[#D1D5DB]">·</span>
              <span>{currentUser.relationship}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl shadow-sm p-5 text-center">
            <div className="text-3xl font-bold text-[#1A1A1A] mb-1">{s.value}</div>
            <div className="text-xs text-[#6B7280]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-[#E5E7EB]">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-[#DC4D64] text-[#DC4D64]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* ── My Votes ── */}
          {activeTab === 'My Votes' && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      {['Proposal', 'Choice', 'Voting Power', 'Date'].map((h) => (
                        <th
                          key={h}
                          className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6 last:pr-0"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5F5F5]">
                    {myVotes.map((v) => (
                      <tr key={v.proposalId}>
                        <td className="py-3.5 pr-6">
                          <Link
                            href={`/portal/proposals/${v.proposalId}`}
                            className="hover:text-[#DC4D64] transition-colors"
                          >
                            <span className="text-[11px] font-mono text-[#9CA3AF] block">
                              {v.proposalNumber}
                            </span>
                            <span className="text-sm font-medium text-[#1A1A1A] line-clamp-1">
                              {v.proposalTitle}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3.5 pr-6">
                          <ChoiceBadge choice={v.choice} />
                        </td>
                        <td className="py-3.5 pr-6 text-xs text-[#6B7280]">
                          {v.power.toLocaleString()} BOLG ({v.powerPercent}%)
                        </td>
                        <td className="py-3.5 text-xs text-[#9CA3AF]">{v.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── My Proposals ── */}
          {activeTab === 'My Proposals' && (
            <div className="space-y-4">
              {myProposals.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-[#9CA3AF] text-sm">No proposals authored yet.</p>
                </div>
              ) : (
                myProposals.map((p) => (
                  <Link
                    key={p.id}
                    href={`/portal/proposals/${p.id}`}
                    className="block border border-[#E5E7EB] rounded-xl p-4 hover:border-[#DC4D64] hover:bg-[#FAFAFA] transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono text-[#9CA3AF]">{p.number}</span>
                        <CategoryBadge category={p.category} />
                      </div>
                      <StatusBadge status={p.status} />
                    </div>
                    <p className="text-sm font-semibold text-[#1A1A1A] mb-3">{p.title}</p>
                    <div className="space-y-1.5">
                      <VoteBar label="FOR" percent={p.forPercent} color="#10B981" />
                      <VoteBar label="AGN" percent={p.againstPercent} color="#DC4D64" />
                    </div>
                    <p className="text-xs text-[#9CA3AF] mt-2">
                      {p.totalVotes} votes · {p.createdAt}
                    </p>
                  </Link>
                ))
              )}
            </div>
          )}

          {/* ── My Discussions ── */}
          {activeTab === 'My Discussions' && (
            <div className="space-y-3">
              {myDiscussions.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-[#9CA3AF] text-sm">No discussions started yet.</p>
                </div>
              ) : (
                myDiscussions.map((d) => (
                  <Link
                    key={d.id}
                    href={`/portal/discussions/${d.id}`}
                    className="flex items-start justify-between p-4 border border-[#E5E7EB] rounded-xl hover:border-[#DC4D64] hover:bg-[#FAFAFA] transition-all gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <CategoryBadge category={d.category} />
                        <StatusBadge status={d.status} />
                      </div>
                      <p className="text-sm font-semibold text-[#1A1A1A] mb-1 line-clamp-1">
                        {d.title}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">
                        👍 {d.supportCount}/{d.minSupport} support · {d.comments.length} comments ·{' '}
                        {d.createdAt}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}

          {/* ── Account ── */}
          {activeTab === 'Account' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', value: currentUser.name },
                  { label: 'Email', value: currentUser.email },
                  { label: 'Mobile', value: currentUser.mobile },
                  { label: 'Relationship', value: currentUser.relationship },
                  { label: 'Member Since', value: currentUser.memberSince },
                  { label: 'Role', value: currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1) },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs text-[#9CA3AF] mb-1">{label}</p>
                    <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center text-sm text-[#1A1A1A] font-medium">
                      {value}
                    </div>
                  </div>
                ))}

                {/* KYC Status */}
                <div>
                  <p className="text-xs text-[#9CA3AF] mb-1">KYC Status</p>
                  <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center gap-2 text-sm font-medium text-[#15803D]">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    Active
                    <CheckCircle size={14} className="text-[#10B981] ml-0.5" />
                  </div>
                </div>

                {/* Wallet Address */}
                <div>
                  <p className="text-xs text-[#9CA3AF] mb-1">Wallet Address</p>
                  {walletConnected ? (
                    <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center gap-2 text-sm text-[#1A1A1A]">
                      <Shield size={14} className="text-[#10B981]" />
                      <span className="font-mono text-xs">0xA4B2...9F3E</span>
                    </div>
                  ) : (
                    <div className="h-11 px-4 rounded-xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-between">
                      <span className="text-sm text-[#9CA3AF]">Not connected</span>
                      <button
                        onClick={() => setWalletConnected(true)}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#DC4D64] text-[#DC4D64] text-xs font-medium hover:bg-[#FDF2F4] transition-colors"
                      >
                        <Wallet size={12} />
                        Connect Wallet
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
