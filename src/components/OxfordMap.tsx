import { ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OXFORD_AREAS, type OxfordArea } from '../data/areas';

interface OxfordMapProps {
  selectedSlug?: string;
  onSelectArea?: (area: OxfordArea) => void;
  focusArea?: OxfordArea;
}

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  jericho: { dx: 12, dy: -6, anchor: 'start' },
  summertown: { dx: 12, dy: 4, anchor: 'start' },
  headington: { dx: -12, dy: -10, anchor: 'end' },
  cowley: { dx: -12, dy: 4, anchor: 'end' },
  botley: { dx: -12, dy: 4, anchor: 'end' },
  marston: { dx: 12, dy: 4, anchor: 'start' },
  iffley: { dx: 12, dy: 4, anchor: 'start' },
  wolvercote: { dx: 12, dy: 4, anchor: 'start' },
};

export function OxfordMap({ selectedSlug, onSelectArea, focusArea }: OxfordMapProps) {
  const activeArea = focusArea ?? OXFORD_AREAS.find((a) => a.slug === selectedSlug) ?? OXFORD_AREAS[0];
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activeArea.coordinates.lat},${activeArea.coordinates.lng}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {focusArea ? `Local Dispatch Map · ${focusArea.zoneLabel}` : 'Oxford Micro-Zone Dispatch Coverage'}
          </p>
          <p className="text-sm font-semibold text-slate-900">
            {activeArea.name} ({activeArea.postcode}) · {activeArea.responseTime} dispatch
          </p>
        </div>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative bg-[#F1F5F9]">
        <svg
          viewBox="0 0 640 440"
          role="img"
          aria-label={`Interactive map of Oxford showing ${activeArea.name} and surrounding micro-areas`}
          className="h-auto w-full select-none"
        >
          <rect width="640" height="440" fill="#F8FAFC" />
          {/* Port Meadow */}
          <path
            d="M 185 75 Q 230 105 242 180 L 210 205 Q 170 165 162 95 Z"
            fill="#E2E8F0"
            opacity="0.7"
          />
          <text x="172" y="138" fontSize="10" fill="#64748B" fontFamily="DM Sans, sans-serif">
            Port Meadow
          </text>
          {/* University Parks & South Park */}
          <rect x="335" y="165" width="48" height="36" rx="6" fill="#E2E8F0" opacity="0.75" />
          <ellipse cx="452" cy="245" rx="28" ry="18" fill="#E2E8F0" opacity="0.7" />

          {/* River Thames (Isis) & River Cherwell */}
          <path
            d="M 155 45 C 195 140, 210 210, 240 265 C 275 318, 330 355, 395 430"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M 390 25 C 385 110, 380 185, 365 255 C 350 305, 345 340, 358 370"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Oxford Ring Road A34/A40 */}
          <ellipse
            cx="335"
            cy="228"
            rx="248"
            ry="188"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />

          {/* Major Oxford Arterial Roads */}
          <line x1="305" y1="220" x2="320" y2="25" stroke="#CBD5E1" strokeWidth="4" />
          <line x1="295" y1="220" x2="215" y2="35" stroke="#CBD5E1" strokeWidth="3.5" />
          <line x1="295" y1="230" x2="65" y2="262" stroke="#CBD5E1" strokeWidth="4" />
          <line x1="320" y1="228" x2="585" y2="208" stroke="#CBD5E1" strokeWidth="4" />
          <line x1="320" y1="240" x2="535" y2="345" stroke="#CBD5E1" strokeWidth="3.5" />
          <line x1="315" y1="242" x2="410" y2="420" stroke="#CBD5E1" strokeWidth="3.5" />
          <line x1="350" y1="210" x2="465" y2="115" stroke="#CBD5E1" strokeWidth="3" />

          {/* Road & District Labels */}
          <text x="278" y="275" fontSize="10" fontWeight="600" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
            OX1 CENTRAL
          </text>
          <text x="86" y="244" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
            Botley Rd
          </text>
          <text x="498" y="196" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
            London Rd
          </text>
          <text x="466" y="346" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
            Cowley Rd
          </text>

          {focusArea && (
            <g>
              <circle
                cx={focusArea.mapPoint.x}
                cy={focusArea.mapPoint.y}
                r="52"
                fill="#EA580C"
                fillOpacity="0.1"
                stroke="#C2410C"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <line
                x1="185"
                y1="255"
                x2={focusArea.mapPoint.x}
                y2={focusArea.mapPoint.y}
                stroke="#C2410C"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            </g>
          )}

          {/* Micro-Zone Interactive Pins */}
          {OXFORD_AREAS.map((area) => {
            const isSelected = area.slug === activeArea.slug;
            const offset = LABEL_OFFSETS[area.slug] ?? { dx: 12, dy: 4, anchor: 'start' as const };
            const pillWidth = Math.round(area.name.length * 6.2 + 16);
            const rectX = offset.anchor === 'end' ? -pillWidth : 0;

            return (
              <g
                key={area.slug}
                transform={`translate(${area.mapPoint.x}, ${area.mapPoint.y})`}
                className="cursor-pointer"
                onClick={() => onSelectArea?.(area)}
              >
                {isSelected && <circle r="18" fill="#EA580C" fillOpacity="0.16" />}
                <circle
                  r={isSelected ? 8 : 6}
                  fill={isSelected ? '#C2410C' : '#0F172A'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <g transform={`translate(${offset.dx}, ${offset.dy})`}>
                  <rect
                    x={rectX}
                    y="-12"
                    width={pillWidth}
                    height="19"
                    rx="4"
                    fill={isSelected ? '#0F172A' : '#FFFFFF'}
                    stroke={isSelected ? '#0F172A' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <text
                    x={offset.anchor === 'end' ? -pillWidth + 8 : 8}
                    y="1"
                    fontSize="11"
                    fontWeight={isSelected ? '700' : '500'}
                    fill={isSelected ? '#FFFFFF' : '#1E293B'}
                    fontFamily="DM Sans, sans-serif"
                  >
                    {area.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-3.5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#C2410C]" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {activeArea.coordinates.lat.toFixed(4)}° N, {Math.abs(activeArea.coordinates.lng).toFixed(4)}° W
              </span>
              <span aria-hidden="true">·</span>
              <span>Streets: {activeArea.localStreets.slice(0, 3).join(', ')}</span>
            </div>
            <p className="text-xs text-slate-600">{activeArea.propertyProfile}</p>
          </div>
          {!focusArea && (
            <Link
              to={`/areas/${activeArea.slug}`}
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              View {activeArea.name} Page
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
