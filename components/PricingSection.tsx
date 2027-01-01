import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/siteData';

interface PricingSectionProps {
  onSelectService: (serviceTitle: string) => void;
  compact?: boolean;
  onViewAll?: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectService,
  compact = false,
  onViewAll,
}) => {
  return (
    <section
      id="pricing"
      className={`border-t border-[#E0E5EC] py-20 sm:py-24 ${compact ? 'bg-white' : 'bg-[#F6F8FC]'}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1A73E8]">Pricing</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
              Transparent flat rates with no hidden retainers.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
              Final quotes depend on mailbox count and migration size, always confirmed in writing
              before work begins.
            </p>
          </div>
          {compact && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#1A73E8] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Compare full pricing table</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                tier.highlighted
                  ? 'border-[#1A73E8] bg-[#F6F8FC] shadow-xs'
                  : 'border-[#E0E5EC] bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#1A73E8]">
                    {tier.highlighted ? 'Most Requested' : tier.delivery}
                  </span>
                  {tier.highlighted && (
                    <span className="text-[#5F6368] tabular-nums">{tier.delivery}</span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-semibold text-[#202124]">{tier.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">{tier.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2 border-b border-[#E0E5EC] pb-6">
                  <span className="font-display text-4xl font-bold tracking-tight text-[#202124] tabular-nums">
                    {tier.price}
                  </span>
                  <span className="text-xs text-[#5F6368]">{tier.unit}</span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#202124]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(tier.serviceRef)}
                className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  tier.highlighted
                    ? 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
                    : 'border border-[#E0E5EC] bg-white text-[#202124] hover:border-[#1A73E8] hover:text-[#1A73E8]'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
