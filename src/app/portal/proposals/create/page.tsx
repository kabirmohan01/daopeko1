'use client';

import { Suspense, useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Search,
  Settings,
  FileText,
  X,
} from 'lucide-react';
import { discussions, platformConfig } from '@/lib/data';
import { categoryConfig } from '@/components/shared/CategoryBadge';

type Discussion = (typeof discussions)[number];

const CATEGORY_OPTIONS = Object.entries(categoryConfig).map(([value, cfg]) => ({
  value,
  label: cfg.label,
}));

const PARAM_OPTIONS = [
  ...platformConfig.map((p) => ({ key: p.key, label: p.label, currentValue: p.value })),
  { key: 'other', label: 'Other / Non-parameter change', currentValue: '' },
];

function ExecutionRadio({
  value,
  selected,
  onSelect,
  icon,
  title,
  description,
}: {
  value: string;
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <label
      onClick={onSelect}
      className="flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all"
      style={
        selected
          ? { borderColor: '#DC4D64', backgroundColor: '#FDF2F4' }
          : { borderColor: '#E5E7EB', backgroundColor: '#FAFAFA' }
      }
    >
      <div
        className="w-4 h-4 rounded-full border-2 mt-0.5 flex-shrink-0 flex items-center justify-center"
        style={
          selected
            ? { borderColor: '#DC4D64', backgroundColor: '#DC4D64' }
            : { borderColor: '#D1D5DB' }
        }
      >
        {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
      </div>
      <div>
        <div className="flex items-center gap-1.5 font-medium text-sm text-[#1A1A1A] mb-0.5">
          {icon} {title}
        </div>
        <p className="text-xs text-[#6B7280]">{description}</p>
      </div>
    </label>
  );
}

function CreateProposalContent() {
  const searchParams = useSearchParams();
  const discussionId = searchParams.get('discussionId');
  const router = useRouter();

  const linkedDiscussion = discussionId
    ? discussions.find((d) => d.id === discussionId) ?? null
    : null;

  const readyDiscussions = discussions.filter((d) => d.status === 'ready');

  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(
    linkedDiscussion
  );
  const [discSearch, setDiscSearch] = useState(linkedDiscussion?.title ?? '');
  const [showDiscDropdown, setShowDiscDropdown] = useState(false);

  const [form, setForm] = useState({
    title: linkedDiscussion?.title ?? '',
    category: linkedDiscussion?.category ?? '',
    description: linkedDiscussion?.description ?? '',
    parameter: '',
    currentValue: '',
    proposedValue: '',
    executionType: 'backend_config',
    votingStart: '',
  });

  const [submitting, setSubmitting] = useState(false);

  const { defaultStart, defaultEnd, minStart } = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const fmt = (dt: Date) => dt.toISOString().split('T')[0];
    const end = new Date(d);
    end.setDate(end.getDate() + 5);
    return { defaultStart: fmt(d), defaultEnd: fmt(end), minStart: fmt(d) };
  }, []);

  const votingStart = form.votingStart || defaultStart;
  const votingEnd = useMemo(() => {
    const d = new Date(votingStart);
    d.setDate(d.getDate() + 5);
    return d.toISOString().split('T')[0];
  }, [votingStart]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'parameter') {
      const param = PARAM_OPTIONS.find((p) => p.key === value);
      setForm((prev) => ({
        ...prev,
        parameter: value,
        currentValue: param?.currentValue ?? '',
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const selectDiscussion = (d: Discussion) => {
    setSelectedDiscussion(d);
    setDiscSearch(d.title);
    setShowDiscDropdown(false);
    setForm((prev) => ({
      ...prev,
      title: d.title,
      category: d.category,
      description: d.description,
    }));
  };

  const clearDiscussion = () => {
    setSelectedDiscussion(null);
    setDiscSearch('');
    setForm((prev) => ({ ...prev, title: '', category: '', description: '' }));
  };

  const filteredDiscs = discSearch.trim()
    ? readyDiscussions.filter((d) =>
        d.title.toLowerCase().includes(discSearch.toLowerCase())
      )
    : readyDiscussions;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDiscussion) return;
    setSubmitting(true);
    setTimeout(() => router.push('/portal/proposals'), 1200);
  };

  const catCfg = categoryConfig[form.category];

  const inputClass =
    'w-full px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all bg-white';

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[#6B7280]">
        <Link href="/portal/proposals" className="hover:text-[#DC4D64] transition-colors">
          Proposals
        </Link>
        <ChevronRight size={14} />
        <span className="text-[#1A1A1A] font-medium">Create Proposal</span>
      </nav>

      {/* Success banner */}
      {submitting && (
        <div className="flex items-center gap-2 px-4 py-3 bg-[#F0FDF4] border border-[#D1FAE5] rounded-xl text-sm text-[#15803D] font-medium">
          <CheckCircle size={16} />
          Proposal published successfully! Redirecting...
        </div>
      )}

      {/* Source banner */}
      {linkedDiscussion && !submitting && (
        <div className="flex items-center gap-2 px-4 py-3 bg-[#F0FDF4] border border-[#D1FAE5] rounded-xl text-sm text-[#15803D] font-medium">
          <CheckCircle size={16} />
          Creating proposal from: &quot;{linkedDiscussion.title}&quot;
        </div>
      )}
      {!linkedDiscussion && !selectedDiscussion && !submitting && (
        <div className="flex items-start gap-2 px-4 py-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl text-sm text-[#92400E]">
          <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
          <span>
            A proposal must be linked to an existing discussion. Search for a discussion below
            or{' '}
            <Link href="/portal/discussions/create" className="underline font-medium">
              create one first
            </Link>
            .
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Left: Form (60%) ── */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* ─ Section 1: Linked Discussion ─ */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide mb-4">
                1 — Linked Discussion
              </h3>

              {selectedDiscussion ? (
                <div className="border border-[#D1FAE5] bg-[#F0FDF4] rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#D1FAE5] text-[#15803D]">
                          Ready for Proposal
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#1A1A1A]">
                        {selectedDiscussion.title}
                      </p>
                      <p className="text-xs text-[#6B7280] mt-1">
                        👍 {selectedDiscussion.supportCount}/{selectedDiscussion.minSupport} support
                        · {selectedDiscussion.comments.length} comments
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearDiscussion}
                      className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors ml-3"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <Search
                    size={15}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Search discussions by title..."
                    value={discSearch}
                    onChange={(e) => {
                      setDiscSearch(e.target.value);
                      setShowDiscDropdown(true);
                    }}
                    onFocus={() => setShowDiscDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDiscDropdown(false), 150)}
                    className={`${inputClass} h-11 pl-10`}
                  />
                  {showDiscDropdown && filteredDiscs.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#E5E7EB] rounded-xl shadow-lg z-20 overflow-hidden">
                      {filteredDiscs.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onMouseDown={() => selectDiscussion(d)}
                          className="w-full text-left px-4 py-3 hover:bg-[#FDF2F4] transition-colors border-b border-[#F5F5F5] last:border-0"
                        >
                          <p className="text-sm font-medium text-[#1A1A1A]">{d.title}</p>
                          <p className="text-xs text-[#10B981] mt-0.5">
                            ✓ Ready · 👍 {d.supportCount}/{d.minSupport}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                  {showDiscDropdown && filteredDiscs.length === 0 && discSearch && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#E5E7EB] rounded-xl shadow-lg z-20 p-4 text-center">
                      <p className="text-sm text-[#6B7280]">No ready discussions found</p>
                      <Link
                        href="/portal/discussions/create"
                        className="text-sm text-[#DC4D64] hover:underline mt-1 inline-block"
                      >
                        + Create a Discussion First
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ─ Section 2: Proposal Details ─ */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide">
                2 — Proposal Details
              </h3>

              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Proposal Title <span className="text-[#DC4D64]">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter proposal title"
                  className={`${inputClass} h-11`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Category <span className="text-[#DC4D64]">*</span>
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className={`${inputClass} h-11 appearance-none cursor-pointer`}
                  style={{ color: form.category === '' ? '#9CA3AF' : '#1A1A1A' }}
                >
                  <option value="" disabled>Select a category...</option>
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Full Description <span className="text-[#DC4D64]">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Full rationale for this proposal..."
                  className={`${inputClass} py-3 resize-none`}
                />
              </div>
            </div>

            {/* ─ Section 3: Parameter Change ─ */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide">
                3 — Parameter Change
              </h3>

              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Governing Parameter
                </label>
                <select
                  name="parameter"
                  value={form.parameter}
                  onChange={handleChange}
                  className={`${inputClass} h-11 appearance-none cursor-pointer`}
                  style={{ color: form.parameter === '' ? '#9CA3AF' : '#1A1A1A' }}
                >
                  <option value="">Select parameter...</option>
                  {PARAM_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                      {opt.currentValue && ` (current: ${opt.currentValue})`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Current Value
                  </label>
                  <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center text-sm text-[#6B7280]">
                    {form.currentValue || '—'}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Proposed New Value <span className="text-[#DC4D64]">*</span>
                  </label>
                  <input
                    type="text"
                    name="proposedValue"
                    value={form.proposedValue}
                    onChange={handleChange}
                    placeholder="e.g. 2 USDT"
                    className={`${inputClass} h-11`}
                  />
                </div>
              </div>

              {/* Execution type radio */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                  Execution Type <span className="text-[#DC4D64]">*</span>
                </label>
                <div className="space-y-2">
                  <ExecutionRadio
                    value="backend_config"
                    selected={form.executionType === 'backend_config'}
                    onSelect={() => setForm((p) => ({ ...p, executionType: 'backend_config' }))}
                    icon={<Settings size={13} />}
                    title="Backend Config Update"
                    description="Instant platform config change. No blockchain transaction required."
                  />
                  <ExecutionRadio
                    value="onchain_transaction"
                    selected={form.executionType === 'onchain_transaction'}
                    onSelect={() =>
                      setForm((p) => ({ ...p, executionType: 'onchain_transaction' }))
                    }
                    icon={<span className="text-sm">⬡</span>}
                    title="On-chain Transaction"
                    description="Updates a smart contract parameter on BOL Mainnet. Requires blockchain transaction."
                  />
                </div>
              </div>
            </div>

            {/* ─ Section 4: Voting Period ─ */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide">
                4 — Voting Period
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Voting Start Date
                  </label>
                  <input
                    type="date"
                    name="votingStart"
                    value={form.votingStart || defaultStart}
                    onChange={handleChange}
                    min={minStart}
                    className={`${inputClass} h-11`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                    Voting End Date
                  </label>
                  <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center text-sm text-[#6B7280]">
                    {votingEnd}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs text-[#9CA3AF]">
                  Voting period is 5 days per platform governance settings.
                </p>
                <p className="text-xs text-[#9CA3AF]">
                  Execution will be available 48 hours after voting ends.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/portal/proposals"
                className="px-5 h-11 rounded-xl border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:bg-[#F5F5F5] transition-colors flex items-center"
              >
                Cancel
              </Link>
              <button
                type="button"
                className="px-5 h-11 rounded-xl border border-[#DC4D64] text-[#DC4D64] text-sm font-medium hover:bg-[#FDF2F4] transition-colors"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                disabled={!selectedDiscussion || submitting}
                className="flex-1 h-11 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors disabled:opacity-40"
              >
                {submitting ? 'Publishing...' : 'Publish Proposal'}
              </button>
            </div>
          </form>
        </div>

        {/* ── Right: Preview + Guidelines (40%) ── */}
        <div className="lg:col-span-2 space-y-4">
          {/* Live preview */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Preview</h3>
            <div className="border border-[#E5E7EB] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-mono text-[#9CA3AF]">BOB-VOTE-004</span>
                {catCfg && (
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: catCfg.bg, color: catCfg.text }}
                  >
                    {catCfg.label}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-[#1A1A1A] leading-snug">
                {form.title || (
                  <span className="text-[#D1D5DB] font-normal italic">Proposal title...</span>
                )}
              </p>

              {/* Parameter change box */}
              {(form.parameter || form.proposedValue) && (
                <div className="border-l-4 border-[#DC4D64] bg-[#FDF2F4] rounded-r-lg px-3 py-2 text-xs space-y-1">
                  <p className="font-semibold text-[#DC4D64] uppercase tracking-wide text-[10px]">
                    Parameter Change
                  </p>
                  {form.currentValue && (
                    <p className="text-[#6B7280]">
                      Current: <span className="font-medium text-[#1A1A1A]">{form.currentValue}</span>
                    </p>
                  )}
                  {form.proposedValue && (
                    <p className="text-[#6B7280]">
                      Proposed:{' '}
                      <span className="font-medium text-[#1A1A1A]">{form.proposedValue}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Execution type */}
              <div className="flex items-center gap-1.5">
                {form.executionType === 'backend_config' ? (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-600 flex items-center gap-1">
                    <Settings size={9} /> Backend Config
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-100 text-indigo-700">
                    ⬡ On-chain
                  </span>
                )}
                <span className="text-xs text-[#9CA3AF]">5 day voting</span>
              </div>
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Proposal Guidelines</h3>
            <div className="space-y-2.5">
              {[
                'Must be linked to an approved discussion',
                'Clearly state the parameter being changed',
                'Provide rationale in description',
                'Only one parameter change per proposal',
                'Voting period is fixed at 5 days',
              ].map((g) => (
                <div key={g} className="flex items-start gap-2 text-sm text-[#6B7280]">
                  <CheckCircle size={14} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                  {g}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreateProposalPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <FileText size={28} className="mx-auto mb-3 text-[#E5E7EB]" />
            <p className="text-sm text-[#9CA3AF]">Loading...</p>
          </div>
        </div>
      }
    >
      <CreateProposalContent />
    </Suspense>
  );
}
