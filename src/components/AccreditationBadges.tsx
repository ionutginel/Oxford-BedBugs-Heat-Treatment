import { useState } from 'react';
import { ACCREDITATION_BADGES, type AccreditationBadge } from '../data/pricingAndFaqs';

interface AccreditationBadgesProps {
  variant?: 'section' | 'footer';
}

function BadgeImage({
  badge,
  compact,
  descriptionId,
}: {
  badge: AccreditationBadge;
  compact?: boolean;
  descriptionId: string;
}) {
  const [stage, setStage] = useState<'primary' | 'local' | 'text'>('primary');

  if (stage === 'text') {
    return (
      <span className="px-2 text-center text-xs font-bold text-[#012555] leading-tight">
        {badge.role}
      </span>
    );
  }

  return (
    <img
      src={stage === 'primary' ? badge.url : badge.fallbackSrc}
      alt={badge.alt}
      title={badge.description}
      aria-describedby={descriptionId}
      width={badge.width}
      height={badge.height}
      referrerPolicy="no-referrer"
      onError={() => setStage((prev) => (prev === 'primary' ? 'local' : 'text'))}
      className={
        compact
          ? 'max-h-9 w-auto max-w-full object-contain'
          : 'max-h-12 w-auto max-w-full object-contain'
      }
    />
  );
}

export function AccreditationBadges({ variant = 'section' }: AccreditationBadgesProps) {
  if (variant === 'footer') {
    return (
      <div className="mt-10 border-t border-[#1a4d8f] pt-8">
        <p className="mb-3 text-xs font-semibold text-slate-300">
          Industry Accreditations &amp; Public Liability Insurance
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ACCREDITATION_BADGES.map((badge, index) => {
            const descId = `footer-badge-desc-${badge.id}`;
            return (
              <figure
                key={badge.id}
                className={`flex h-14 items-center justify-center rounded-lg bg-white px-3 py-2 ${
                  index === ACCREDITATION_BADGES.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
                title={badge.description}
              >
                <BadgeImage badge={badge} compact descriptionId={descId} />
                <figcaption id={descId} className="sr-only">
                  {badge.description}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Pest control accreditations and insurance"
      className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#e10c0f]">
              Accreditations, Registers &amp; Cover
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[#012555] sm:text-2xl">
              Certified UK Pest Control Standards &amp; Insured Service
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Verified technical membership &amp; public liability protection across Oxfordshire
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ACCREDITATION_BADGES.map((badge, index) => {
            const descId = `section-badge-desc-${badge.id}`;
            return (
              <figure
                key={badge.id}
                className={`flex flex-col items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-4 text-center ${
                  index === ACCREDITATION_BADGES.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="flex h-14 w-full items-center justify-center">
                  <BadgeImage badge={badge} descriptionId={descId} />
                </div>
                <figcaption className="text-xs font-medium text-slate-600 leading-tight">
                  {badge.role}
                  <span id={descId} className="sr-only">
                    {' '}
                    — {badge.description}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
