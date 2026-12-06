import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

export function UnreadStar({ count, className }) {
  const label = count > 99 ? '99+' : String(count);
  return (
    <span
      className={cn('relative inline-flex h-10 w-10 items-center justify-center', className)}
      aria-label={`${label} unread updates`}
    >
      <span className="absolute inset-0 rounded-full bg-red-600 shadow-sm" aria-hidden />
      <Star className="relative h-7 w-7 fill-red-600 text-yellow-300" strokeWidth={2.25} aria-hidden />
      <span className="absolute text-[11px] font-extrabold leading-none text-yellow-300 [text-shadow:0_1px_1px_rgba(0,0,0,0.65)]">
        {label}
      </span>
    </span>
  );
}
