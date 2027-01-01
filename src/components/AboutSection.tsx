import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { ABOUT_IMAGE, ABOUT_STANDARDS } from '../data/siteData';

export const AboutSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="border-y border-[#E0E5EC] bg-[#F6F8FC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Image column */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#E0E5EC] bg-white">
              {!imgFailed ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="MailCraft email specialists collaborating at a bright desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full min-h-[280px] w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <Users className="h-10 w-10 text-[#1A73E8]" />
                  <p className="text-sm font-medium text-[#202124]">
                    Dedicated Gmail &amp; Workspace Specialists
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Editorial text column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1A73E8]">About Us</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
              Built for teams that rely on email every day.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5F6368]">
              MailCraft started in 2021 to remove the guesswork from business Gmail setups, domain
              authentication, and inbox migrations. Whether you are a solo founder launching your
              first custom domain or an operations lead migrating fifty seats, we handle every
              record and test quietly behind the scenes.
            </p>

            <div className="mt-8 divide-y divide-[#E0E5EC] border-t border-[#E0E5EC]">
              {ABOUT_STANDARDS.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="text-base font-semibold text-[#202124]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5F6368]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
