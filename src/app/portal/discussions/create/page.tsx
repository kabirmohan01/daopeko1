'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, CheckCircle, Calendar, MessageSquare } from 'lucide-react';
import { categoryConfig } from '@/components/shared/CategoryBadge';
import UserAvatar from '@/components/shared/UserAvatar';

const CATEGORY_OPTIONS = [
  { value: 'fee_parameters', label: 'Fee Parameters' },
  { value: 'deposit_rates', label: 'Deposit Rates' },
  { value: 'lending_rules', label: 'Lending Rules' },
  { value: 'platform_limits', label: 'Platform Limits' },
  { value: 'treasury', label: 'Treasury' },
  { value: 'other', label: 'Other' },
];

function PreviewCard({
  title,
  category,
  description,
}: {
  title: string;
  category: string;
  description: string;
}) {
  const isEmpty = !title && !category;
  const catCfg = categoryConfig[category];

  if (isEmpty) {
    return (
      <div className="bg-[#F5F5F5] rounded-2xl border-2 border-dashed border-[#E5E7EB] p-8 text-center">
        <MessageSquare size={28} className="mx-auto mb-3 text-[#D1D5DB]" />
        <p className="text-sm text-[#9CA3AF]">Fill in the form to see a preview of your discussion.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E5E7EB]">
      <div className="p-5">
        {/* Category badge */}
        {catCfg && (
          <div className="mb-3">
            <span
              className="px-2.5 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: catCfg.bg, color: catCfg.text }}
            >
              {catCfg.label}
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-base font-bold text-[#1A1A1A] leading-snug mb-3">
          {title || <span className="text-[#9CA3AF] font-normal italic">Discussion title...</span>}
        </h3>

        {/* Author */}
        <div className="flex items-center gap-2 mb-3">
          <UserAvatar initials="AA" size="sm" />
          <span className="text-xs text-[#6B7280]">
            Ahmed Al Mansouri
            <span className="mx-1.5 text-[#D1D5DB]">•</span>
            Just now
          </span>
        </div>

        {/* Description preview */}
        {description ? (
          <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">{description}</p>
        ) : (
          <p className="text-xs text-[#D1D5DB] italic">Description will appear here...</p>
        )}
      </div>

      {/* Preview footer */}
      <div className="px-5 py-3 bg-[#FAFAFA] border-t border-[#E5E7EB] flex items-center gap-3 text-xs text-[#9CA3AF]">
        <span className="flex items-center gap-1">
          <Calendar size={11} />
          Deadline TBD
        </span>
        <span className="flex items-center gap-1">
          👍 0 / 5 required
        </span>
        <span className="flex items-center gap-1">
          <MessageSquare size={11} />
          0 comments
        </span>
      </div>
    </div>
  );
}

export default function CreateDiscussionPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    proposedChange: '',
    deadline: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const { minDate, maxDate } = useMemo(() => {
    const min = new Date();
    min.setDate(min.getDate() + 3);
    const max = new Date();
    max.setDate(max.getDate() + 14);
    const fmt = (d: Date) => d.toISOString().split('T')[0];
    return { minDate: fmt(min), maxDate: fmt(max) };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => router.push('/portal/discussions'), 1200);
  };

  const inputClass =
    'w-full px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all';

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[#6B7280]">
        <Link href="/portal/discussions" className="hover:text-[#DC4D64] transition-colors">
          Discussions
        </Link>
        <ChevronRight size={14} />
        <span className="text-[#1A1A1A] font-medium">Create Discussion</span>
      </nav>

      {/* Success banner */}
      {submitting && (
        <div className="flex items-center gap-2 px-4 py-3 bg-[#F0FDF4] border border-[#D1FAE5] rounded-xl text-sm text-[#15803D] font-medium">
          <CheckCircle size={16} />
          Discussion posted successfully! Redirecting...
        </div>
      )}

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Left: Form (60%) ── */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-1">Start a Discussion</h2>
            <p className="text-sm text-[#6B7280] mb-6">
              Propose a governance idea for community debate before formal voting.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Discussion Title */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Discussion Title <span className="text-[#DC4D64]">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Reduce USDT processing fee from 5 to 2"
                  className={`${inputClass} h-11`}
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Category <span className="text-[#DC4D64]">*</span>
                </label>
                <div className="relative">
                  {form.category && categoryConfig[form.category] && (
                    <span
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full pointer-events-none"
                      style={{ backgroundColor: categoryConfig[form.category].text }}
                    />
                  )}
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                    className={`${inputClass} h-11 ${form.category ? 'pl-8' : ''} bg-white appearance-none cursor-pointer`}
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
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Description <span className="text-[#DC4D64]">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Describe the current situation, the problem, and why a change is needed. Minimum 100 characters."
                  className={`${inputClass} py-3 resize-none`}
                />
                <p className="text-xs text-[#9CA3AF] mt-1">
                  {form.description.length} characters
                  {form.description.length < 100 && form.description.length > 0 && (
                    <span className="text-[#F59E0B] ml-1">
                      ({100 - form.description.length} more needed)
                    </span>
                  )}
                </p>
              </div>

              {/* Proposed Change */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Proposed Change <span className="text-[#DC4D64]">*</span>
                </label>
                <textarea
                  name="proposedChange"
                  value={form.proposedChange}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="What specific parameter or rule do you want to change? e.g. Reduce usdt_processing_fee from 5 USDT to 2 USDT"
                  className={`${inputClass} py-3 resize-none`}
                />
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Discussion Deadline <span className="text-[#DC4D64]">*</span>
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  required
                  min={minDate}
                  max={maxDate}
                  className={`${inputClass} h-11`}
                />
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Minimum 3 days, maximum 14 days. Proposal can only be created after deadline if
                  consensus is met.
                </p>
              </div>

              {/* Minimum Support (read-only) */}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Minimum Support Required
                </label>
                <div className="h-11 px-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] flex items-center text-sm text-[#1A1A1A] font-semibold">
                  5
                </div>
                <p className="text-xs text-[#9CA3AF] mt-1">Set by platform governance settings</p>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/portal/discussions"
                  className="flex-1 h-11 rounded-xl border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:bg-[#F5F5F5] transition-colors flex items-center justify-center"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-11 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Posting...' : 'Post Discussion'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ── Right: Preview (40%) ── */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Preview</h3>
            <PreviewCard
              title={form.title}
              category={form.category}
              description={form.description}
            />
          </div>

          {/* Tips card */}
          <div className="bg-[#FDF2F4] rounded-2xl p-5">
            <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">Tips for a good discussion</h4>
            <ul className="space-y-2 text-xs text-[#6B7280]">
              {[
                'Be specific about which parameter you want to change',
                'Include data or evidence to support your proposal',
                'Explain the expected impact on the platform',
                'Keep the title concise and descriptive',
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC4D64] mt-1 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
