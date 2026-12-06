import { useState } from 'react';
import { ArrowRight, Check, Layers, Plug, SlidersHorizontal } from 'lucide-react';
import { PRODUCT_CATALOGUE, type MaterialOption } from '../../data/cabinetry';
import type { AppRoute } from '../../data/routes';
import { loadUserPreferences, saveUserPreferences } from '../../utils/session';

interface ProductsPageProps {
  onRequestQuote: (preselectedService?: string) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

type CategoryFilter = 'all' | MaterialOption['category'];

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'door-styles', label: 'Door Styles & Finishes' },
  { id: 'hardware-storage', label: 'Hardware & Organizers' },
  { id: 'electrical-integration', label: 'Integrated Electrical' },
];

export function ProductsPage({ onRequestQuote, onNavigate }: ProductsPageProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>(() => loadUserPreferences().productsFilter);

  const handleSelectFilter = (filter: CategoryFilter) => {
    setActiveFilter(filter);
    saveUserPreferences({ productsFilter: filter });
  };

  const items =
    activeFilter === 'all'
      ? PRODUCT_CATALOGUE
      : PRODUCT_CATALOGUE.filter((item) => item.category === activeFilter);

  const getCategoryIcon = (category: MaterialOption['category']) => {
    if (category === 'door-styles') return Layers;
    if (category === 'hardware-storage') return SlidersHorizontal;
    return Plug;
  };

  return (
    <div className="bg-[#F5F2EC] py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="reveal-fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#DCD7CE] items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">Products &amp; Materials</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171717]">
              Cabinetry doors, hardware &amp; integrated electrical
            </h1>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#524B42] max-w-md lg:ml-auto leading-relaxed">
              Browse the door finishes, functional storage accessories, and code-compliant lighting and power components we supply and install.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Product categories"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFilter(tab.id)}
                className={`px-4 py-2.5 min-h-11 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171717] text-[#F5F2EC] border-[#171717]'
                    : 'bg-[#FAF8F4] text-[#524B42] border-[#DCD7CE] hover:border-[#B18A4A] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Catalogue Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <article
                key={item.id}
                className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#B18A4A]">{item.subtitle}</span>
                    <Icon className="w-4 h-4 text-[#7B7266]" strokeWidth={1.5} />
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold text-[#171717]">{item.name}</h2>
                  <p className="mt-2.5 text-sm text-[#524B42] leading-relaxed">{item.description}</p>

                  <ul className="mt-5 space-y-2">
                    {item.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-sm text-[#171717]">
                        <Check className="w-4 h-4 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DCD7CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#6E665A]">
                    <strong className="text-[#171717]">Best for:</strong> {item.bestFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(`Custom Kitchen Cabinets & Millwork — ${item.name}`)}
                    className="btn-interactive inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#B18A4A] shrink-0 cursor-pointer"
                  >
                    <span>Specify</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Cross-Link */}
        <div className="mt-14 p-8 rounded-2xl bg-[#EDE8DF] border border-[#DCD7CE] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              Want to see how we design &amp; install these materials?
            </h2>
            <p className="mt-1 text-sm text-[#524B42]">
              Review our 5-step cabinetry workflow or read our care &amp; rough-in guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('custom-cabinets')}
              className="btn-interactive px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
            >
              Custom Cabinets Process
            </button>
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="btn-interactive px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer"
            >
              Care &amp; Planning Resources
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
