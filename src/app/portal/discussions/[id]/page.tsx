'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ChevronRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  Clock,
  Send,
  FileText,
} from 'lucide-react';
import { discussions } from '@/lib/data';
import CategoryBadge from '@/components/shared/CategoryBadge';
import StatusBadge from '@/components/shared/StatusBadge';
import UserAvatar from '@/components/shared/UserAvatar';

type Comment = {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  content: string;
  time: string;
};

function SupportCircles({ count, required }: { count: number; required: number }) {
  const filled = Math.min(count, required);
  const extra = Math.max(0, count - required);
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: required }, (_, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
            style={
              i < filled
                ? { backgroundColor: '#10B981', borderColor: '#10B981' }
                : { backgroundColor: 'transparent', borderColor: '#E5E7EB' }
            }
          >
            {i < filled && (
              <CheckCircle size={12} className="text-white" strokeWidth={3} />
            )}
          </div>
        ))}
      </div>
      {extra > 0 && (
        <span className="text-xs font-medium text-[#10B981]">+{extra} more</span>
      )}
    </div>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm animate-in"
      onClick={onClose}
    >
      <CheckCircle size={16} className="text-[#10B981]" />
      {message}
    </div>
  );
}

export default function DiscussionDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const original = discussions.find((d) => d.id === id);

  const [comments, setComments] = useState<Comment[]>(
    original ? [...original.comments] : []
  );
  const [commentText, setCommentText] = useState('');
  const [userReaction, setUserReaction] = useState<'support' | 'oppose' | null>(null);
  const [supportCount, setSupportCount] = useState(original?.supportCount ?? 0);
  const [opposeCount, setOpposeCount] = useState(original?.opposeCount ?? 0);
  const [toast, setToast] = useState<string | null>(null);
  const [deadlineExtended, setDeadlineExtended] = useState(false);

  if (!original) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <p className="text-[#6B7280]">Discussion not found.</p>
          <Link href="/portal/discussions" className="text-[#DC4D64] text-sm mt-2 inline-block hover:underline">
            ← Back to Discussions
          </Link>
        </div>
      </div>
    );
  }

  const discussion = original;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleReaction = (type: 'support' | 'oppose') => {
    if (userReaction === type) {
      setUserReaction(null);
      if (type === 'support') setSupportCount((c) => c - 1);
      else setOpposeCount((c) => c - 1);
    } else {
      if (userReaction === 'support') setSupportCount((c) => c - 1);
      if (userReaction === 'oppose') setOpposeCount((c) => c - 1);
      setUserReaction(type);
      if (type === 'support') setSupportCount((c) => c + 1);
      else setOpposeCount((c) => c + 1);
    }
  };

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: `c${Date.now()}`,
      userId: 'u1',
      userName: 'Ahmed Al Mansouri',
      avatar: 'AA',
      content: commentText.trim(),
      time: 'just now',
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText('');
    showToast('Comment posted');
  };

  const handleExtendDeadline = () => {
    setDeadlineExtended(true);
    showToast('Deadline extended to Mar 8, 2026');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-[#6B7280]">
        <Link href="/portal/discussions" className="hover:text-[#DC4D64] transition-colors">
          Discussions
        </Link>
        <ChevronRight size={14} />
        <span className="text-[#1A1A1A] font-medium line-clamp-1">{discussion.title}</span>
      </nav>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* ── Left column (65%) ── */}
        <div className="lg:col-span-3 space-y-5">
          {/* Header card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <CategoryBadge category={discussion.category} />
              <StatusBadge status={discussion.status} />
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-[#1A1A1A] leading-snug mb-4">
              {discussion.title}
            </h1>

            {/* Author row */}
            <div className="flex items-center gap-2">
              <UserAvatar initials={discussion.authorAvatar} size="md" />
              <div>
                <span className="text-sm font-medium text-[#1A1A1A]">{discussion.authorName}</span>
                <span className="text-xs text-[#9CA3AF] ml-2">Posted {discussion.createdAt}</span>
              </div>
            </div>

            {/* Alert banners */}
            {discussion.status === 'ready' && (
              <div className="mt-4 flex items-start gap-2.5 px-4 py-3 bg-[#F0FDF4] border border-[#D1FAE5] rounded-xl">
                <CheckCircle size={16} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#15803D] font-medium">
                  This discussion has reached consensus and is ready for a proposal.
                </p>
              </div>
            )}
            {discussion.status === 'failed' && (
              <div className="mt-4 flex items-start gap-2.5 px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl">
                <XCircle size={16} className="text-[#DC2626] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#DC2626] font-medium">
                  This discussion did not reach consensus by the deadline.
                </p>
              </div>
            )}
          </div>

          {/* Description card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-[#1A1A1A] mb-4">Overview</h2>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-5">{discussion.description}</p>

            {/* Proposed change highlight */}
            <div className="border-l-4 border-[#DC4D64] bg-[#FDF2F4] rounded-r-xl px-4 py-3">
              <p className="text-xs font-semibold text-[#DC4D64] uppercase tracking-wide mb-1">
                Proposed Change
              </p>
              <p className="text-sm text-[#1A1A1A] font-medium">{discussion.proposedChange}</p>
            </div>
          </div>

          {/* Comments card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-[#1A1A1A] mb-5">
              Discussion ({comments.length} comments)
            </h2>

            {/* Comment list */}
            <div className="space-y-0 divide-y divide-[#F5F5F5]">
              {comments.map((comment) => (
                <div key={comment.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <UserAvatar initials={comment.avatar} size="sm" />
                    <span className="text-sm font-semibold text-[#1A1A1A]">{comment.userName}</span>
                    <span className="text-xs text-[#9CA3AF]">{comment.time}</span>
                  </div>
                  <p className="text-sm text-[#6B7280] leading-relaxed pl-9">{comment.content}</p>
                </div>
              ))}
            </div>

            {/* Comment input */}
            <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
              <div className="flex items-start gap-3">
                <UserAvatar initials="AA" size="sm" />
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add your comment..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handlePostComment();
                    }}
                  />
                  <div className="flex justify-end mt-2">
                    <button
                      onClick={handlePostComment}
                      disabled={!commentText.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors disabled:opacity-40"
                    >
                      <Send size={13} />
                      Post Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right column (35%) ── */}
        <div className="lg:col-span-2 space-y-4">
          {/* Discussion Info */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-4">Discussion Info</h3>
            <div className="space-y-4">
              {/* Status */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6B7280]">Status</span>
                <StatusBadge status={discussion.status} />
              </div>

              {/* Deadline */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6B7280]">Deadline</span>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-medium text-[#1A1A1A]">
                    <Calendar size={13} className="text-[#9CA3AF]" />
                    {deadlineExtended ? 'Mar 8, 2026' : discussion.deadlineLabel}
                  </div>
                  <p className="text-xs mt-0.5">
                    {discussion.daysRemaining > 0 ? (
                      <span className="text-[#F59E0B] flex items-center gap-1 justify-end">
                        <Clock size={11} /> {discussion.daysRemaining} days remaining
                      </span>
                    ) : (
                      <span className="text-[#9CA3AF]">
                        {deadlineExtended ? '9 days remaining' : 'Deadline passed'}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {/* Support */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#6B7280]">Support</span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: supportCount >= discussion.minSupport ? '#10B981' : '#6B7280' }}
                  >
                    {supportCount} / {discussion.minSupport} required
                  </span>
                </div>
                <SupportCircles count={supportCount} required={discussion.minSupport} />
              </div>

              {/* Oppose */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6B7280]">Oppose</span>
                <span className="text-sm font-medium text-[#1A1A1A]">{opposeCount}</span>
              </div>

              <div className="border-t border-[#E5E7EB] pt-3 space-y-2">
                {/* Category */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6B7280]">Category</span>
                  <CategoryBadge category={discussion.category} />
                </div>
                {/* Author */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6B7280]">Author</span>
                  <div className="flex items-center gap-1.5">
                    <UserAvatar initials={discussion.authorAvatar} size="xs" />
                    <span className="text-xs font-medium text-[#1A1A1A]">
                      {discussion.authorName}
                    </span>
                  </div>
                </div>
                {/* Posted */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6B7280]">Posted</span>
                  <span className="text-xs text-[#1A1A1A]">{discussion.createdAt}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reaction card */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-1">Cast Your Reaction</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">One reaction per member</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleReaction('support')}
                className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 transition-all font-medium text-sm"
                style={
                  userReaction === 'support'
                    ? { borderColor: '#10B981', backgroundColor: '#F0FDF4', color: '#15803D' }
                    : { borderColor: '#E5E7EB', backgroundColor: '#FAFAFA', color: '#6B7280' }
                }
              >
                <span className="text-xl">👍</span>
                <span>Support ({supportCount})</span>
              </button>
              <button
                onClick={() => handleReaction('oppose')}
                className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 transition-all font-medium text-sm"
                style={
                  userReaction === 'oppose'
                    ? { borderColor: '#DC4D64', backgroundColor: '#FEF2F2', color: '#DC2626' }
                    : { borderColor: '#E5E7EB', backgroundColor: '#FAFAFA', color: '#6B7280' }
                }
              >
                <span className="text-xl">👎</span>
                <span>Oppose ({opposeCount})</span>
              </button>
            </div>
          </div>

          {/* Create Proposal card — only if ready */}
          {discussion.status === 'ready' && (
            <div className="bg-[#F0FDF4] border border-[#D1FAE5] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={18} className="text-[#10B981]" />
                <h3 className="text-sm font-semibold text-[#15803D]">Consensus Reached</h3>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                This discussion has met the support threshold and deadline. It is ready to be
                escalated to a formal vote.
              </p>
              <Link
                href={`/portal/proposals/create?discussionId=${discussion.id}`}
                className="w-full h-10 rounded-xl bg-[#DC4D64] text-white text-sm font-medium hover:bg-[#C4364F] transition-colors flex items-center justify-center gap-2"
              >
                <FileText size={15} />
                Create Proposal →
              </Link>
            </div>
          )}

          {/* Extend Deadline card — only if failed */}
          {discussion.status === 'failed' && !deadlineExtended && (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-[#F59E0B]" />
                <h3 className="text-sm font-semibold text-[#1A1A1A]">Deadline Passed</h3>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                Support was not reached. You may extend the deadline once by up to 7 days.
              </p>
              <button
                onClick={handleExtendDeadline}
                className="w-full h-10 rounded-xl border border-[#DC4D64] text-[#DC4D64] text-sm font-medium hover:bg-[#FDF2F4] transition-colors"
              >
                Extend by 7 Days
              </button>
            </div>
          )}

          {/* Post-extension state */}
          {discussion.status === 'failed' && deadlineExtended && (
            <div className="bg-[#F0FDF4] border border-[#D1FAE5] rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#10B981]" />
                <p className="text-sm text-[#15803D] font-medium">Deadline extended to Mar 8, 2026</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
