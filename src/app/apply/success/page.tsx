'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function ApplySuccessPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-10 text-center">
        {/* Success icon */}
        <div className="flex items-center justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#F0FDF4] flex items-center justify-center">
            <CheckCircle size={40} className="text-[#10B981]" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-[#1A1A1A] mb-4">Application Submitted</h1>

        {/* Body */}
        <p className="text-sm text-[#6B7280] leading-relaxed mb-8">
          Thank you. We have received your application and will review it within 2 business days.
          You will receive an email at the address provided with your next steps.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            href="/portal/proposals"
            className="w-full h-12 rounded-xl bg-[#DC4D64] text-white font-medium text-sm hover:bg-[#C4364F] transition-colors flex items-center justify-center"
          >
            View Active Proposals
          </Link>
          <Link
            href="/"
            className="w-full h-12 rounded-xl border border-[#DC4D64] text-[#DC4D64] font-medium text-sm hover:bg-[#FDF2F4] transition-colors flex items-center justify-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
