'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, CheckCircle } from 'lucide-react';

export default function ApplyPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    relationship: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (f: File) => {
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/apply/success');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      {/* Back nav */}
      <div className="max-w-lg mx-auto w-full px-6 pt-8 pb-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1A1A1A] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-start justify-center px-6 pb-16">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm p-8 mt-4">
          {/* Logo + header */}
          <div className="flex flex-col items-center mb-8 text-center">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-base mb-4"
              style={{ backgroundColor: '#DC4D64' }}
            >
              B
            </div>
            <h1 className="text-2xl font-bold text-[#1A1A1A] mb-2">Apply for DAO Access</h1>
            <p className="text-sm text-[#6B7280] max-w-sm leading-relaxed">
              Eligible Peko investors and stakeholders can apply to join the governance community.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Full Name <span className="text-[#DC4D64]">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                placeholder="Ahmed Al Mansouri"
                className="w-full h-11 px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Email Address <span className="text-[#DC4D64]">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="ahmed@peko.ae"
                className="w-full h-11 px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Mobile Number <span className="text-[#DC4D64]">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                required
                placeholder="+971 50 000 0000"
                className="w-full h-11 px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] placeholder-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all"
              />
            </div>

            {/* Relationship */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Relationship to Peko <span className="text-[#DC4D64]">*</span>
              </label>
              <select
                name="relationship"
                value={form.relationship}
                onChange={handleChange}
                required
                className="w-full h-11 px-4 rounded-xl border border-[#E5E7EB] text-sm text-[#1A1A1A] outline-none focus:ring-2 focus:ring-[#DC4D64] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                style={{ color: form.relationship === '' ? '#9CA3AF' : '#1A1A1A' }}
              >
                <option value="" disabled>
                  Select relationship...
                </option>
                <option value="investor">Peko Investor</option>
                <option value="stakeholder">Peko Stakeholder</option>
                <option value="partner">Strategic Partner</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* File upload */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Upload Identity Document <span className="text-[#DC4D64]">*</span>
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className="relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors"
                style={{
                  borderColor: dragging ? '#DC4D64' : file ? '#10B981' : '#E5E7EB',
                  backgroundColor: dragging ? '#FDF2F4' : file ? '#F0FDF4' : '#FAFAFA',
                }}
              >
                {file ? (
                  <div className="flex items-center justify-center gap-3">
                    <CheckCircle size={20} className="text-[#10B981]" />
                    <span className="text-sm font-medium text-[#1A1A1A]">{file.name}</span>
                  </div>
                ) : (
                  <>
                    <Upload size={24} className="mx-auto mb-3 text-[#9CA3AF]" />
                    <p className="text-sm font-medium text-[#1A1A1A] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      Passport or Emirates ID · PDF, JPG, PNG · Max 10MB
                    </p>
                  </>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#DC4D64] text-white font-medium text-sm hover:bg-[#C4364F] transition-colors mt-2"
            >
              Submit Application
            </button>
          </form>

          {/* Note */}
          <p className="text-xs text-[#9CA3AF] text-center mt-6 leading-relaxed">
            Your application will be reviewed by our team. Approved applicants receive a KYC
            verification link within 2 business days.
          </p>
        </div>
      </div>
    </div>
  );
}
