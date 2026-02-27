'use client';

import Link from 'next/link';
import { ArrowRightLeft, TrendingUp, Shield, ArrowRight, Clock } from 'lucide-react';
import { proposals } from '@/lib/data';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
        style={{ backgroundColor: '#DC4D64' }}
      >
        B
      </div>
      <span className="font-semibold text-[#1A1A1A] text-base">Bank of Bolias</span>
    </div>
  );
}

function HeroIllustration() {
  return (
    <svg
      width="520"
      height="340"
      viewBox="0 0 520 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-lg"
    >
      {/* Background hexagon outlines */}
      <polygon
        points="200,30 240,8 280,30 280,74 240,96 200,74"
        stroke="#DC4D64"
        strokeOpacity="0.15"
        strokeWidth="1.5"
        fill="none"
      />
      <polygon
        points="280,74 320,52 360,74 360,118 320,140 280,118"
        stroke="#DC4D64"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        fill="none"
      />
      <polygon
        points="120,118 160,96 200,118 200,162 160,184 120,162"
        stroke="#DC4D64"
        strokeOpacity="0.12"
        strokeWidth="1.5"
        fill="none"
      />
      <polygon
        points="280,162 320,140 360,162 360,206 320,228 280,206"
        stroke="#DC4D64"
        strokeOpacity="0.25"
        strokeWidth="2"
        fill="#DC4D64"
        fillOpacity="0.03"
      />
      <polygon
        points="200,206 240,184 280,206 280,250 240,272 200,250"
        stroke="#9CA3AF"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        fill="none"
      />
      <polygon
        points="360,118 400,96 440,118 440,162 400,184 360,162"
        stroke="#9CA3AF"
        strokeOpacity="0.15"
        strokeWidth="1"
        fill="none"
      />
      <polygon
        points="120,206 160,184 200,206 200,250 160,272 120,250"
        stroke="#DC4D64"
        strokeOpacity="0.1"
        strokeWidth="1"
        fill="none"
      />

      {/* Connection lines */}
      <line x1="240" y1="96" x2="240" y2="184" stroke="#DC4D64" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="320" y1="140" x2="240" y2="184" stroke="#9CA3AF" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="160" y1="184" x2="240" y2="184" stroke="#9CA3AF" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="320" y1="140" x2="320" y2="228" stroke="#DC4D64" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="240" y1="8" x2="320" y2="52" stroke="#DC4D64" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="400" y1="96" x2="320" y2="140" stroke="#9CA3AF" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 5" />

      {/* Primary nodes (filled circles) */}
      <circle cx="240" cy="52" r="6" fill="#DC4D64" fillOpacity="0.7" />
      <circle cx="320" cy="96" r="8" fill="#DC4D64" fillOpacity="0.9" />
      <circle cx="240" cy="184" r="10" fill="#DC4D64" fillOpacity="0.8" />
      <circle cx="320" cy="184" r="5" fill="#DC4D64" fillOpacity="0.5" />
      <circle cx="160" cy="140" r="6" fill="#9CA3AF" fillOpacity="0.5" />
      <circle cx="400" cy="140" r="5" fill="#9CA3AF" fillOpacity="0.4" />
      <circle cx="240" cy="272" r="4" fill="#DC4D64" fillOpacity="0.3" />
      <circle cx="160" cy="228" r="5" fill="#9CA3AF" fillOpacity="0.35" />

      {/* Small accent dots scattered */}
      <circle cx="180" cy="60" r="3" fill="#DC4D64" fillOpacity="0.2" />
      <circle cx="370" cy="52" r="3" fill="#DC4D64" fillOpacity="0.15" />
      <circle cx="450" cy="200" r="3" fill="#9CA3AF" fillOpacity="0.25" />
      <circle cx="100" cy="160" r="3" fill="#DC4D64" fillOpacity="0.15" />
      <circle cx="290" cy="300" r="3" fill="#9CA3AF" fillOpacity="0.2" />

      {/* Ring around central node */}
      <circle cx="240" cy="184" r="18" stroke="#DC4D64" strokeOpacity="0.15" strokeWidth="1.5" fill="none" />
      <circle cx="240" cy="184" r="28" stroke="#DC4D64" strokeOpacity="0.08" strokeWidth="1" fill="none" />
    </svg>
  );
}

const activeProposals = proposals.filter((p) => p.status === 'active');

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Top Nav ── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo />
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl border border-[#DC4D64] text-[#DC4D64] text-sm font-medium hover:bg-[#FDF2F4] transition-colors"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-white"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 100% 0%, #FDF2F4 0%, #fff5f6 35%, transparent 65%), #ffffff',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6"
                style={{ backgroundColor: '#FDF2F4', color: '#DC4D64' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC4D64]" />
                DAO Governance Portal
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight mb-6">
                Govern the Future
                <br />
                <span style={{ color: '#DC4D64' }}>of Banking</span>
              </h1>
              <p className="text-lg text-[#6B7280] max-w-xl mb-10 leading-relaxed">
                Bank of Bolias DAO empowers Peko investors and stakeholders to shape platform
                parameters through transparent, community-driven governance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/apply"
                  className="px-7 py-3.5 rounded-xl bg-[#DC4D64] text-white font-medium text-base hover:bg-[#C4364F] transition-colors shadow-sm"
                >
                  Apply for Access
                </Link>
                <Link
                  href="/portal/proposals"
                  className="px-7 py-3.5 rounded-xl border border-[#DC4D64] text-[#DC4D64] font-medium text-base hover:bg-[#FDF2F4] transition-colors"
                >
                  View Proposals
                </Link>
              </div>
            </div>

            {/* Illustration */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#F5F5F5] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-[#E5E7EB]">
            {[
              { label: 'Active Proposals', value: '2' },
              { label: 'BOLG Holders', value: '48' },
              { label: 'Votes Cast', value: '1,240' },
              { label: 'Proposals Executed', value: '8' },
            ].map((stat, i) => (
              <div key={i} className="px-8 py-2 text-center first:pl-0 last:pr-0">
                <div className="text-3xl font-bold text-[#1A1A1A] mb-1">{stat.value}</div>
                <div className="text-sm text-[#6B7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#1A1A1A]">How It Works</h2>
          </div>

          <div className="relative">
            {/* Dashed connecting line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-[#E5E7EB] z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {[
                {
                  num: '01',
                  title: 'Apply & Verify',
                  desc: 'Submit your details and complete identity verification to join the DAO.',
                },
                {
                  num: '02',
                  title: 'Join Discussions',
                  desc: 'Engage with the community on governance ideas and build consensus.',
                },
                {
                  num: '03',
                  title: 'Vote on Proposals',
                  desc: 'Cast BOLG-weighted votes on formal proposals within the voting window.',
                },
                {
                  num: '04',
                  title: 'See Changes Execute',
                  desc: 'Watch approved changes update the platform parameters in real time.',
                },
              ].map((step) => (
                <div key={step.num} className="flex flex-col items-center text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-lg mb-5 shadow-md"
                    style={{ backgroundColor: '#DC4D64' }}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-[#1A1A1A] text-lg mb-2">{step.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── What You Can Govern ── */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#1A1A1A]">What the DAO Governs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Fee Parameters */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: '#FDF2F4' }}
              >
                <ArrowRightLeft size={22} style={{ color: '#DC4D64' }} />
              </div>
              <h3 className="font-semibold text-[#1A1A1A] text-lg mb-3">Fee Parameters</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-5">
                Control transfer fees across all supported stablecoins and digital assets on the
                platform.
              </p>
              <div className="space-y-2">
                {['USDT Processing Fee', 'USDC Fee', 'ETH Processing Fee'].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC4D64] flex-shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>

            {/* Deposit & Lending Rates */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: '#F0FDF4' }}
              >
                <TrendingUp size={22} style={{ color: '#10B981' }} />
              </div>
              <h3 className="font-semibold text-[#1A1A1A] text-lg mb-3">Deposit & Lending Rates</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-5">
                Set yield rates for structured deposit products and lending facilities offered to
                clients.
              </p>
              <div className="space-y-2">
                {['12-month deposit rate', 'Lending APR', '3-month deposit rate'].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Limits */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: '#FFF7ED' }}
              >
                <Shield size={22} style={{ color: '#F59E0B' }} />
              </div>
              <h3 className="font-semibold text-[#1A1A1A] text-lg mb-3">Platform Limits</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-5">
                Define operational thresholds and safeguards that govern platform behaviour and
                user access.
              </p>
              <div className="space-y-2">
                {['Daily transfer limits', 'Minimum deposit amounts', 'Max withdrawal thresholds'].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] flex-shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Active Proposals Preview ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#1A1A1A]">Active Proposals</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {activeProposals.map((proposal) => (
              <div key={proposal.id} className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#6B7280] font-mono">{proposal.number}</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {proposal.categoryLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                    <Clock size={12} />
                    {proposal.daysRemaining} days left
                  </div>
                </div>

                <h3 className="font-semibold text-[#1A1A1A] text-base mb-4 leading-snug">
                  {proposal.title}
                </h3>

                {/* Vote bars */}
                <div className="space-y-2 mb-5">
                  <div>
                    <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>For</span>
                      <span>{proposal.forPercent}%</span>
                    </div>
                    <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#10B981]"
                        style={{ width: `${proposal.forPercent}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>Against</span>
                      <span>{proposal.againstPercent}%</span>
                    </div>
                    <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#DC4D64]"
                        style={{ width: `${proposal.againstPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6B7280]">
                    {proposal.totalVotes} votes · Quorum{' '}
                    {proposal.quorumReached ? (
                      <span className="text-[#10B981]">reached</span>
                    ) : (
                      <span className="text-[#F59E0B]">pending</span>
                    )}
                  </span>
                  <Link
                    href="/login"
                    className="flex items-center gap-1 text-sm text-[#DC4D64] font-medium hover:underline"
                  >
                    Login to vote <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/portal/proposals"
              className="inline-flex items-center gap-2 text-[#DC4D64] font-medium hover:underline"
            >
              View All Proposals <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ backgroundColor: '#1A1A1A' }} className="text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8 pb-8 border-b border-white/10">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: '#DC4D64' }}
              >
                B
              </div>
              <span className="font-semibold text-white text-base">Bank of Bolias</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>

            {/* Chain */}
            <div className="text-sm text-white/40">Powered by BOL Mainnet</div>
          </div>

          <p className="text-sm text-white/30 text-center">
            © 2026 Bank of Bolias. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
