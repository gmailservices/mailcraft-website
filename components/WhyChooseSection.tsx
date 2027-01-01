import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import {
  SECURITY_IMAGE,
  TESTIMONIALS,
  WHY_CHOOSE_BENEFITS,
} from '../data/siteData';

export const WhyChooseSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1A73E8]">Why Choose MailCraft</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
            Reliable delivery, verified DNS hygiene, and human accountability.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
            We focus on durable setups that keep your team sending cleanly long after handover.
          </p>
        </div>

        {/* 6 benefits grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[#E0E5EC] pt-10 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_BENEFITS.map((benefit) => (
            <div key={benefit.index} className="flex flex-col">
              <span className="font-mono text-xs font-medium text-[#1A73E8] tabular-nums">
                {benefit.index}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#202124]">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Adjacent Verified Testimonials + Security visual */}
        <div className="mt-16 border-t border-[#E0E5EC] pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#1A73E8]">Customer Testimonials</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#202124]">
                Verified project outcomes from business clients.
              </h3>
            </div>
            <p className="text-xs text-[#5F6368]">Published with client engagement details</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-4">
              <div className="h-full overflow-hidden rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC]">
                {!imgFailed ? (
                  <img
                    src={SECURITY_IMAGE}
                    alt="Hardware security key, laptop, and smartphone arranged for email security verification"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full min-h-[260px] w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-8 text-center">
                    <Shield className="h-10 w-10 text-[#1A73E8]" />
                    <p className="text-sm font-medium text-[#202124]">
                      Verified Security &amp; DNS Standards
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:col-span-8 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#188038]">{item.outcome}</p>
                    <blockquote className="mt-3 text-sm leading-relaxed text-[#202124]">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-[#E0E5EC] pt-4">
                    <div className="text-sm font-semibold text-[#202124]">{item.author}</div>
                    <div className="text-xs text-[#5F6368]">
                      {item.role}, {item.company}
                    </div>
                    <div className="mt-1.5 text-[11px] text-[#5F6368]">
                      {item.serviceUsed} · {item.engagementDate}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
