export const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  open: { label: 'Open', bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  ready: { label: 'Ready for Proposal', bg: '#F0FDF4', text: '#15803D', dot: '#10B981' },
  failed: { label: 'Failed', bg: '#FEF2F2', text: '#DC2626', dot: '#DC4D64' },
  converted: { label: 'Converted', bg: '#F5F5F5', text: '#6B7280', dot: '#9CA3AF' },
  active: { label: 'Active', bg: '#FDF2F4', text: '#DC4D64', dot: '#DC4D64' },
  passed: { label: 'Passed', bg: '#F0FDF4', text: '#15803D', dot: '#10B981' },
  executed: { label: 'Executed', bg: '#F0FDF4', text: '#15803D', dot: '#10B981' },
  pending: { label: 'Pending', bg: '#FFFBEB', text: '#B45309', dot: '#F59E0B' },
};

export default function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] ?? { label: status, bg: '#F5F5F5', text: '#6B7280', dot: '#9CA3AF' };
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5"
      style={{ backgroundColor: config.bg, color: config.text }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: config.dot }}
      />
      {config.label}
    </span>
  );
}
