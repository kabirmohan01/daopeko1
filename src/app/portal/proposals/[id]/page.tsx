'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ChevronRight,
  CheckCircle,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  ExternalLink,
  Send,
} from 'lucide-react';
import { proposals, discussions } from '@/lib/data';
import CategoryBadge from '@/components/shared/CategoryBadge';
import StatusBadge from '@/components/shared/StatusBadge';
import UserAvatar from '@/components/shared/UserAvatar';

const VoteDonutChart = dynamic(
  () => import('@/components/shared/VoteDonutChart'),
  { ssr: false }
);

type VoteChoice = 'for' | 'against' | 'abstain';

function ExecutionTypeBadge({ type, label }: { type: string; label: string }) {
  if (type === 'backend_config') {
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 flex items-center gap-1">
        <Settings size={10} /> {label}
      </span>
    );
  }
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 flex items-center gap-1">
      ⬡ {label}
    </span>
  );
}

function ChoiceBadge({ choice }: { choice: string }) {
  const cfg: Record<string, { bg: string; text: string; label: string }> = {
    for: { bg: '#F0FDF4', text: '#15803D', label: 'FOR' },
    against: { bg: '#FEF2F2', text: '#DC2626', label: 'AGAINST' },
    abstain: { bg: '#F5F5F5', text: '#6B7280', label: 'ABSTAIN' },
  };
  const c = cfg[choice] ?? cfg.abstain;
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-bold"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      {c.label}
    </span>
  );
}

function VoteResultBar({ label, percent, votes, color }: { label: string; percent: number; votes: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[#6B7280] w-14 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2.5 bg-[#F5F5F5] rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-semibold w-8 text-right" style={{ color }}>{percent}%</span>
      <span className="text-xs text-[#9CA3AF] w-12 flex-shrink-0">{votes} votes</span>
    </div>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm cursor-pointer"
      onClick={onClose}
    >
      <CheckCircle size={15} className="text-[#10B981]" />
      {message}
    </div>
  );
}

export default function ProposalDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const proposal = proposals.find((p) => p.id === id);

  const [activeTab, setActiveTab] = useState<'overview' | 'votes' | 'timeline'>('overview');
  const [selectedVote, setSelectedVote] = useState<VoteChoice | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [voteComment, setVoteComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [forVotes, setForVotes] = useState(proposal?.forVotes ?? 0);
  const [againstVotes, setAgainstVotes] = useState(proposal?.againstVotes ?? 0);
  const [abstainVotes, setAbstainVotes] = useState(proposal?.abstainVotes ?? 0);
  const [toast, setToast] = useState<string | null>(null);

  if (!proposal) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <p className="text-[#6B7280] mb-3">Proposal not found.</p>
          <Link href="/portal/proposals" className="text-[#DC4D64] text-sm hover:underline">
            ← Back to Proposals
          </Link>
        </div>
      </div>
    );
  }

  const linkedDiscussion = proposal.discussionId
    ? discussions.find((d) => d.id === proposal.discussionId)
    : null;

  const totalVotes = forVotes + againstVotes + abstainVotes;
  const forPct = totalVotes > 0 ? Math.round((forVotes / totalVotes) * 100) : 0;
  const againstPct = totalVotes > 0 ? Math.round((againstVotes / totalVotes) * 100) : 0;
  const abstainPct = totalVotes > 0 ? Math.round((abstainVotes / totalVotes) * 100) : 0;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmitVote = () => {
    if (!selectedVote) return;
    setSubmitting(true);
    setTimeout(() => {
      setHasVoted(true);
      setSubmitting(false);
      if (selectedVote === 'for') setForVotes((v) => v + 1);
      else if (selectedVote === 'against') setAgainstVotes((v) => v + 1);
      else setAbstainVotes((v) => v + 1);
      showToast('Vote submitted successfully');
    }, 900);
  };

  /* ── TIMELINE data ── */
  const timelineEvents = [
    {
      label: 'Discussion Created',
      date: linkedDiscussion?.createdAt ?? proposal.createdAt,
      status: 'done',
    },
    {
      label: 'Consensus Reached',
      date: linkedDiscussion?.deadlineLabel ?? proposal.votingStart,
      status: 'done',
    },
    { label: 'Proposal Published', date: proposal.createdAt, status: 'done' },
    {
      label: 'Voting Period',
      date: `${proposal.votingStart} → ${proposal.votingEnd}`,
      status: proposal.status === 'active' ? 'active' : 'done',
    },
    {
      label: 'Execution Delay (48 hours)',
      date: `After ${proposal.votingEnd}`,
      status:
        proposal.status === 'active'
          ? 'pending'
          : proposal.status === 'passed'
          ? 'active'
          : 'done',
    },
    {
      label: 'Execution Available',
      date: proposal.executionAvailableAt,
      status:
        proposal.status === 'executed'
          ? 'done'
          : proposal.status === 'passed'
          ? 'pending'
          : 'pending',
    },
  ];

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'votes', label: `Votes (${totalVotes})` },
    { key: 'timeline', label: 'Timeline' },
  ] as const;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[#6B7280]">
        <Link href="/portal/proposals" className="hover:text-[#DC4D64] transition-colors">
          Proposals
        </Link>
        <ChevronRight size={14} />
        <span className="text-[#1A1A1A] font-medium">{proposal.number}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* ── Left column (65%) ── */}
        <div className="lg:col-span-3 space-y-5">
          {/* Header card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <span className="text-xs font-mono text-[#9CA3AF]">{proposal.number}</span>
              <CategoryBadge category={proposal.category} />
              <ExecutionTypeBadge type={proposal.executionType} label={proposal.executionTypeLabel} />
              <div className="ml-auto">
                <StatusBadge status={proposal.status} />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-[#1A1A1A] leading-snug mb-4">
              {proposal.title}
            </h1>

            {/* Author + linked discussion */}
            <div className="flex items-center gap-2 flex-wrap">
              <UserAvatar initials={proposal.authorAvatar} size="md" />
              <div>
                <span className="text-sm font-medium text-[#1A1A1A]">{proposal.authorName}</span>
                <span className="text-xs text-[#9CA3AF] ml-2">{proposal.createdAt}</span>
              </div>
            </div>
            {linkedDiscussion && (
              <div className="mt-3 flex items-center gap-1.5 text-sm text-[#6B7280]">
                <span>Linked to discussion:</span>
                <Link
                  href={`/portal/discussions/${proposal.discussionId}`}
                  className="text-[#DC4D64] font-medium hover:underline flex items-center gap-1"
                >
                  {linkedDiscussion.title}
                  <ExternalLink size={12} />
                </Link>
              </div>
            )}
          </div>

          {/* Tab bar */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex border-b border-[#E5E7EB]">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? 'border-[#DC4D64] text-[#DC4D64]'
                      : 'border-transparent text-[#6B7280] hover:text-[#1A1A1A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {/* ── Overview ── */}
              {activeTab === 'overview' && (
                <div className="space-y-5">
                  <p className="text-sm text-[#6B7280] leading-relaxed">{proposal.description}</p>

                  {/* Parameter change box */}
                  <div className="border-l-4 border-[#DC4D64] bg-[#FDF2F4] rounded-r-xl">
                    <div className="px-5 py-4">
                      <p className="text-xs font-semibold text-[#DC4D64] uppercase tracking-wide mb-3">
                        Parameter Change
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-xs text-[#9CA3AF] mb-0.5">Parameter</p>
                          <p className="font-medium text-[#1A1A1A]">{proposal.parameterLabel}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#9CA3AF] mb-0.5">Execution</p>
                          <p className="font-medium text-[#1A1A1A]">{proposal.executionTypeLabel}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#9CA3AF] mb-0.5">Current Value</p>
                          <p className="font-mono font-medium text-[#6B7280]">{proposal.oldValue}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#9CA3AF] mb-0.5">Proposed Value</p>
                          <p className="font-mono font-semibold text-[#10B981]">{proposal.newValue}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Amber notice */}
                  <div className="flex items-start gap-2.5 px-4 py-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl">
                    <AlertTriangle size={15} className="text-[#D97706] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-[#92400E]">
                      This change will affect all{' '}
                      {proposal.parameterLabel.toLowerCase()} on the platform immediately
                      upon execution.
                    </p>
                  </div>
                </div>
              )}

              {/* ── Votes tab ── */}
              {activeTab === 'votes' && (
                <div className="space-y-5">
                  {/* Summary row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'FOR', count: forVotes, color: '#10B981', bg: '#F0FDF4' },
                      { label: 'AGAINST', count: againstVotes, color: '#DC4D64', bg: '#FEF2F2' },
                      { label: 'ABSTAIN', count: abstainVotes, color: '#9CA3AF', bg: '#F5F5F5' },
                    ].map((v) => (
                      <div
                        key={v.label}
                        className="rounded-xl p-3 text-center"
                        style={{ backgroundColor: v.bg }}
                      >
                        <p className="text-2xl font-bold" style={{ color: v.color }}>
                          {v.count}
                        </p>
                        <p className="text-xs font-medium mt-0.5" style={{ color: v.color }}>
                          {v.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Voter table */}
                  {proposal.voters.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-[#E5E7EB]">
                            {['Voter', 'Choice', 'Voting Power', 'Date', 'Comment'].map((h) => (
                              <th
                                key={h}
                                className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-4 last:pr-0"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F5F5F5]">
                          {proposal.voters.map((voter) => (
                            <tr key={voter.userId}>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-2">
                                  <UserAvatar initials={voter.avatar} size="xs" />
                                  <span className="text-sm font-medium text-[#1A1A1A]">
                                    {voter.name}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 pr-4">
                                <ChoiceBadge choice={voter.choice} />
                              </td>
                              <td className="py-3 pr-4 text-xs text-[#6B7280]">
                                {voter.power.toLocaleString()} BOLG ({voter.powerPercent}%)
                              </td>
                              <td className="py-3 pr-4 text-xs text-[#9CA3AF]">{voter.date}</td>
                              <td className="py-3 text-xs text-[#6B7280] max-w-[160px]">
                                {voter.comment || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-[#9CA3AF] text-sm">
                      No votes recorded yet.
                    </div>
                  )}
                </div>
              )}

              {/* ── Timeline tab ── */}
              {activeTab === 'timeline' && (
                <div className="space-y-0">
                  {timelineEvents.map((event, i) => {
                    const isLast = i === timelineEvents.length - 1;
                    const dotColor =
                      event.status === 'done'
                        ? '#10B981'
                        : event.status === 'active'
                        ? '#DC4D64'
                        : '#D1D5DB';
                    const lineColor = event.status === 'done' ? '#D1FAE5' : '#E5E7EB';
                    return (
                      <div key={i} className="flex gap-4">
                        {/* Dot + line */}
                        <div className="flex flex-col items-center">
                          <div
                            className="w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={
                              event.status === 'done'
                                ? { backgroundColor: '#10B981', borderColor: '#10B981' }
                                : event.status === 'active'
                                ? { backgroundColor: '#FDF2F4', borderColor: '#DC4D64' }
                                : { backgroundColor: '#FAFAFA', borderColor: '#E5E7EB' }
                            }
                          >
                            {event.status === 'done' && (
                              <CheckCircle size={13} className="text-white" strokeWidth={3} />
                            )}
                            {event.status === 'active' && (
                              <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: '#DC4D64' }}
                              />
                            )}
                          </div>
                          {!isLast && (
                            <div
                              className="w-0.5 flex-1 my-1 min-h-[24px]"
                              style={{ backgroundColor: lineColor }}
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className="pb-5">
                          <p
                            className="text-sm font-medium"
                            style={{
                              color:
                                event.status === 'done'
                                  ? '#1A1A1A'
                                  : event.status === 'active'
                                  ? '#DC4D64'
                                  : '#9CA3AF',
                            }}
                          >
                            {event.label}
                            {event.status === 'active' && (
                              <span className="ml-2 text-xs font-normal">(In progress)</span>
                            )}
                          </p>
                          <p className="text-xs text-[#9CA3AF] mt-0.5">{event.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Right column (35%) ── */}
        <div className="lg:col-span-2 space-y-4">
          {/* Cast Your Vote — only if active */}
          {proposal.status === 'active' && (
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h3 className="text-sm font-semibold text-[#1A1A1A] mb-1">Cast Your Vote</h3>
              <p className="text-xs text-[#9CA3AF] mb-4">
                Your voting power: 50,000 BOLG (5.2%)
              </p>

              {hasVoted ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#F0FDF4] border border-[#D1FAE5] rounded-xl">
                    <CheckCircle size={16} className="text-[#10B981]" />
                    <p className="text-sm text-[#15803D] font-medium">
                      You voted{' '}
                      <span className="uppercase font-bold">{selectedVote}</span> on this
                      proposal
                    </p>
                  </div>
                  <p className="text-xs text-center text-[#9CA3AF]">
                    You voted on Feb 27, 2026
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {(
                    [
                      { key: 'for', label: '✓ Vote For', activeColor: '#10B981', activeBg: '#F0FDF4', activeBorder: '#10B981' },
                      { key: 'against', label: '✗ Vote Against', activeColor: '#DC2626', activeBg: '#FEF2F2', activeBorder: '#DC4D64' },
                      { key: 'abstain', label: '— Abstain', activeColor: '#6B7280', activeBg: '#F5F5F5', activeBorder: '#9CA3AF' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.key}
                      onClick={() => setSelectedVote(btn.key)}
                      className="w-full h-11 rounded-xl border-2 text-sm font-medium transition-all"
                      style={
                        selectedVote === btn.key
                          ? { borderColor: btn.activeBorder, backgroundColor: btn.activeBg, color: btn.activeColor }
                          : { borderColor: '#E5E7EB', backgroundColor: '#FAFAFA', color: '#6B7280' }
                      }
                    >
                      {btn.label}
                    </button>
                  ))}

                  {/* Comment textarea (after selection) */}
                  {selectedVote && (
                    <div className="pt-2 space-y-2">
                      <textarea
                        value={voteComment}
                        onChange={(e) => setVoteComment(e.target.value)}
                        placeholder="Add an optional comment..."
                        rows={2}
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all resize-none"
                      />
                      <button
                        onClick={handleSubmitVote}
                        disabled={submitting}
                        className="w-full h-11 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                      >
                        {submitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send size={14} /> Submit Vote
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Results card */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Current Results</h3>

            {/* Donut chart */}
            <VoteDonutChart forPct={forPct} againstPct={againstPct} abstainPct={abstainPct} />

            {/* Legend */}
            <div className="space-y-2 mt-2">
              <VoteResultBar label="FOR" percent={forPct} votes={forVotes} color="#10B981" />
              <VoteResultBar label="AGAINST" percent={againstPct} votes={againstVotes} color="#DC4D64" />
              <VoteResultBar label="ABSTAIN" percent={abstainPct} votes={abstainVotes} color="#9CA3AF" />
            </div>

            <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#6B7280]">Total votes</span>
                <span className="font-medium text-[#1A1A1A]">{totalVotes}</span>
              </div>
              <div className="flex justify-between text-xs items-center">
                <span className="text-[#6B7280]">Quorum</span>
                <span className="flex items-center gap-1 font-medium text-[#10B981]">
                  {totalVotes} / {proposal.quorumRequired}
                  {proposal.quorumReached && <CheckCircle size={12} />}
                </span>
              </div>
            </div>
          </div>

          {/* Proposal Info card */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Proposal Info</h3>
            <div className="space-y-3">
              {[
                { label: 'Status', value: <StatusBadge status={proposal.status} /> },
                {
                  label: 'Voting ends',
                  value: (
                    <span className="text-sm font-medium text-[#1A1A1A]">
                      {proposal.votingEnd}
                    </span>
                  ),
                },
                {
                  label: 'Time remaining',
                  value:
                    proposal.daysRemaining > 0 ? (
                      <span className="flex items-center gap-1 text-sm font-medium text-[#F59E0B]">
                        <Clock size={13} /> {proposal.daysRemaining} days
                      </span>
                    ) : (
                      <span className="text-sm text-[#9CA3AF]">Ended</span>
                    ),
                },
                {
                  label: 'Execution available',
                  value: (
                    <span className="text-sm text-[#6B7280]">{proposal.executionAvailableAt}</span>
                  ),
                },
                {
                  label: 'Execution type',
                  value: (
                    <ExecutionTypeBadge
                      type={proposal.executionType}
                      label={proposal.executionTypeLabel}
                    />
                  ),
                },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[#6B7280]">{label}</span>
                  <div>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
