import { cn } from '../../utils/cn';

export function UnreadStar({ count, className }) {
  const label = count > 99 ? '99+' : String(count);
  return (
    <span
      className={cn(
        'inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 via-amber-300 to-orange-400 px-1.5 text-sm font-black leading-none text-red-700 shadow-[0_0_0_3px_rgba(253,224,71,0.7),0_6px_14px_rgba(245,158,11,0.45)]',
        label.length > 2 && 'text-[11px]',
        className
      )}
      aria-label={`${label} unread updates`}
    >
      {label}
    </span>
  );
}
