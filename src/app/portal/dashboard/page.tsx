import Link from 'next/link';
import { ArrowRight, Clock, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { proposals, discussions, platformConfig } from '@/lib/data';

const activeProposals = proposals.filter((p) => p.status === 'active');
const recentDiscussions = discussions.slice(0, 3);

const categoryColors: Record<string, { bg: string; text: string }> = {
  fee_parameters: { bg: '#EFF6FF', text: '#1D4ED8' },
  deposit_rates: { bg: '#F0FDF4', text: '#15803D' },
  platform_limits: { bg: '#FAF5FF', text: '#7E22CE' },
};

function VoteBar({
  label,
  percent,
  color,
}: {
  label: string;
  percent: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-xs text-[#6B7280] w-14 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-[#6B7280] w-8 text-right flex-shrink-0">{percent}%</span>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    ready: '#10B981',
    open: '#3B82F6',
    failed: '#DC4D64',
  };
  return (
    <span
      className="w-2 h-2 rounded-full flex-shrink-0 mt-[5px]"
      style={{ backgroundColor: colors[status] ?? '#9CA3AF' }}
    />
  );
}

const statCards = [
  {
    label: 'Your BOLG Balance',
    value: '50,000',
    sub: '5.2% voting power',
    subColor: '#10B981',
    accent: false,
  },
  {
    label: 'Votes Cast',
    value: '12',
    sub: 'across all proposals',
    subColor: '#6B7280',
    accent: false,
  },
  {
    label: 'Active Proposals',
    value: '2',
    sub: 'requiring your vote',
    subColor: '#F59E0B',
    accent: true,
  },
  {
    label: 'Discussions Open',
    value: '2',
    sub: 'pending consensus',
    subColor: '#6B7280',
    accent: false,
  },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* ── Welcome row ── */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1A1A1A]">Welcome back, Ahmed</h2>
        <span className="text-sm text-[#6B7280]">Friday, Feb 27, 2026</span>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="text-xs text-[#6B7280] mb-2">{card.label}</div>
            <div
              className="text-2xl font-bold mb-1"
              style={{ color: card.accent ? '#DC4D64' : '#1A1A1A' }}
            >
              {card.value}
            </div>
            <div className="text-xs" style={{ color: card.subColor }}>
              {card.sub}
            </div>
          </div>
        ))}
      </div>

      {/* ── Main content (two columns) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ─ Left: Active Proposals (3/5 = 60%) ─ */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#1A1A1A]">Active Proposals</h3>
            <Link
              href="/portal/proposals"
              className="flex items-center gap-1 text-sm text-[#DC4D64] hover:underline font-medium"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {activeProposals.map((proposal) => {
            const catColor = categoryColors[proposal.category] ?? {
              bg: '#F5F5F5',
              text: '#6B7280',
            };

            return (
              <div key={proposal.id} className="bg-white rounded-2xl shadow-sm p-6">
                {/* Tags */}
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <span className="text-[11px] font-mono text-[#9CA3AF]">{proposal.number}</span>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: catColor.bg, color: catColor.text }}
                  >
                    {proposal.categoryLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#F5F5F5] text-[#6B7280]">
                    {proposal.executionTypeLabel}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-semibold text-[#1A1A1A] mb-4 leading-snug">
                  {proposal.title}
                </h4>

                {/* Vote bars */}
                <div className="space-y-2 mb-4">
                  <VoteBar label="For" percent={proposal.forPercent} color="#10B981" />
                  <VoteBar label="Against" percent={proposal.againstPercent} color="#DC4D64" />
                  <VoteBar label="Abstain" percent={proposal.abstainPercent} color="#9CA3AF" />
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {proposal.daysRemaining} days remaining
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={12} />
                      {proposal.totalVotes} / {proposal.quorumRequired} quorum
                      {proposal.quorumReached && (
                        <CheckCircle size={12} className="text-[#10B981]" />
                      )}
                    </span>
                  </div>
                  <Link
                    href={`/portal/proposals/${proposal.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-[#DC4D64] hover:underline"
                  >
                    Vote Now <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─ Right: Recent Discussions (2/5 = 40%) ─ */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#1A1A1A]">Recent Discussions</h3>
            <Link
              href="/portal/discussions"
              className="flex items-center gap-1 text-sm text-[#DC4D64] hover:underline font-medium"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm divide-y divide-[#E5E7EB]">
            {recentDiscussions.map((discussion) => (
              <div key={discussion.id} className="p-4">
                <div className="flex items-start gap-2.5">
                  <StatusDot status={discussion.status} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] leading-snug mb-1.5 line-clamp-2">
                      {discussion.title}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[#6B7280]">
                        👍 {discussion.supportCount}/{discussion.minSupport}
                        {discussion.daysRemaining > 0
                          ? ` · ${discussion.daysRemaining}d left`
                          : discussion.daysRemaining === 0
                          ? ' · Deadline today'
                          : ' · Deadline passed'}
                      </span>
                      <Link
                        href={`/portal/discussions/${discussion.id}`}
                        className="text-xs text-[#DC4D64] font-medium hover:underline flex-shrink-0"
                      >
                        View →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Governance summary mini-card */}
          <div
            className="rounded-2xl p-5"
            style={{ backgroundColor: '#FDF2F4' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} style={{ color: '#DC4D64' }} />
              <span className="text-sm font-semibold text-[#1A1A1A]">Your Activity</span>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Proposals Created', value: '3' },
                { label: 'Discussions Started', value: '5' },
                { label: 'Comments Made', value: '18' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">{item.label}</span>
                  <span className="font-semibold text-[#1A1A1A]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Platform Config Overview ── */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="font-semibold text-[#1A1A1A] mb-5">Current Governed Parameters</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6">
                  Parameter
                </th>
                <th className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6">
                  Current Value
                </th>
                <th className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6">
                  Category
                </th>
                <th className="text-left text-xs font-medium text-[#6B7280] pb-3">
                  Last Proposal
                </th>
              </tr>
            </thead>
            <tbody>
              {platformConfig.map((item, i) => {
                const catColor = Object.entries({
                  'Fee Parameters': { bg: '#EFF6FF', text: '#1D4ED8' },
                  'Deposit Rates': { bg: '#F0FDF4', text: '#15803D' },
                  'Platform Limits': { bg: '#FAF5FF', text: '#7E22CE' },
                }).find(([k]) => k === item.category)?.[1] ?? { bg: '#F5F5F5', text: '#6B7280' };

                return (
                  <tr
                    key={item.key}
                    className={i % 2 === 0 ? '' : ''}
                    style={{ backgroundColor: i % 2 === 0 ? '#FAFAFA' : '#FFFFFF' }}
                  >
                    <td className="py-3 px-3 rounded-l-lg font-medium text-[#1A1A1A] pr-6">
                      {item.label}
                    </td>
                    <td className="py-3 pr-6">
                      <span className="font-mono text-sm text-[#1A1A1A]">{item.value}</span>
                    </td>
                    <td className="py-3 pr-6">
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: catColor.bg, color: catColor.text }}
                      >
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 pr-3 rounded-r-lg text-xs text-[#6B7280]">
                      {item.lastProposal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
