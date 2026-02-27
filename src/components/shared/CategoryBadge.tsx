export const categoryConfig: Record<string, { label: string; bg: string; text: string }> = {
  fee_parameters: { label: 'Fee Parameters', bg: '#EFF6FF', text: '#1D4ED8' },
  deposit_rates: { label: 'Deposit Rates', bg: '#F0FDF4', text: '#15803D' },
  platform_limits: { label: 'Platform Limits', bg: '#FAF5FF', text: '#7E22CE' },
  lending_rules: { label: 'Lending Rules', bg: '#FFF7ED', text: '#C2410C' },
  treasury: { label: 'Treasury', bg: '#FFFBEB', text: '#B45309' },
  other: { label: 'Other', bg: '#F5F5F5', text: '#6B7280' },
};

export default function CategoryBadge({ category }: { category: string }) {
  const config = categoryConfig[category] ?? { label: category, bg: '#F5F5F5', text: '#6B7280' };
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: config.bg, color: config.text }}
    >
      {config.label}
    </span>
  );
}
