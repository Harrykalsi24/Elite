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
  const desktopPointer = breakpoint === 'lg' ? 'lg:pointer-events-auto' : 'md:pointer-events-auto';

  return (
    <div
      id={id}
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${desktopContents} ${
        expanded
          ? 'grid-rows-[1fr] opacity-100'
          : `grid-rows-[0fr] opacity-0 pointer-events-none ${desktopPointer}`
      }`}
    >
      <div className={`overflow-hidden ${desktopContents}`}>
        <div className={`grid grid-cols-1 ${gapClass} ${desktopContents}`}>
          {children}
        </div>
      </div>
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
        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] hover:text-[#101010] transition-colors duration-200 cursor-pointer"
      >
        <span>{expanded ? 'Show Less' : `View More (${hiddenCount})`}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#B18A4A] transition-transform duration-300 motion-reduce:transition-none ${
            expanded ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
        />
      </button>
    </div>
  );
}
