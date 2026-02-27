const sizeMap = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
};

export default function UserAvatar({
  initials,
  size = 'md',
}: {
  initials: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}) {
  return (
    <div
      className={`${sizeMap[size]} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}
      style={{ backgroundColor: '#DC4D64' }}
    >
      {initials}
    </div>
  );
}
