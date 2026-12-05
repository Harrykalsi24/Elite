import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type Breakpoint = 'md' | 'lg';

interface MobileCollapsibleRegionProps {
  id: string;
  expanded: boolean;
  breakpoint?: Breakpoint;
  gapClass?: string;
  children: ReactNode;
}

export function MobileCollapsibleRegion({
  id,
  expanded,
  breakpoint = 'md',
  gapClass = 'gap-y-10',
  children,
}: MobileCollapsibleRegionProps) {
  const desktopContents = breakpoint === 'lg' ? 'lg:contents' : 'md:contents';

  return (
    <div
      id={id}
      className={`${
        expanded
          ? 'grid animate-[modalBackdropIn_160ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none'
          : 'hidden'
      } grid-cols-1 ${gapClass} ${desktopContents}`}
    >
      {children}
    </div>
  );
}

interface MobileExpandButtonProps {
  expanded: boolean;
  onToggle: () => void;
  controlsId: string;
  hiddenCount: number;
  breakpoint?: Breakpoint;
}

export function MobileExpandButton({
  expanded,
  onToggle,
  controlsId,
  hiddenCount,
  breakpoint = 'md',
}: MobileExpandButtonProps) {
  const hideOnDesktop = breakpoint === 'lg' ? 'lg:hidden' : 'md:hidden';

  return (
    <div className={`mt-6 flex justify-center ${hideOnDesktop}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={controlsId}
        className="btn-interactive inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] hover:text-[#171717] cursor-pointer"
      >
        <span>
          {expanded ? (
            'Show less'
          ) : (
            <>
              View more (<span className="tabular-nums">{hiddenCount}</span>)
            </>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#B18A4A] transition-transform duration-150 motion-reduce:transition-none ${
            expanded ? 'rotate-180' : ''
          }`}
          strokeWidth={1.5}
        />
      </button>
    </div>
  );
}
