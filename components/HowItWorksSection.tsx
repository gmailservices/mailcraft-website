import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="border-t border-[#E0E5EC] bg-[#F6F8FC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1A73E8]">How It Works</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
            A straightforward four-step delivery process.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
            Every project follows the same documented sequence from initial DNS check to verified
            handoff.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-[#E0E5EC] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#5F6368] tabular-nums">
                  <span className="font-mono font-medium text-[#1A73E8]">Step {item.step}</span>
                  <span>{item.timeframe}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#202124]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
