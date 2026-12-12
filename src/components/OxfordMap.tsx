import { ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OXFORDSHIRE_AREAS, OXFORD_CITY_DISTRICTS, type OxfordArea } from '../data/areas';

interface OxfordMapProps {
  selectedSlug?: string;
  onSelectArea?: (area: OxfordArea) => void;
  focusArea?: OxfordArea;
}

const CITY_LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  jericho: { dx: 12, dy: -6, anchor: 'start' },
  summertown: { dx: 12, dy: 4, anchor: 'start' },
  headington: { dx: -12, dy: -10, anchor: 'end' },
  cowley: { dx: -12, dy: 4, anchor: 'end' },
  botley: { dx: -12, dy: 4, anchor: 'end' },
  marston: { dx: 12, dy: 4, anchor: 'start' },
  iffley: { dx: 12, dy: 4, anchor: 'start' },
  wolvercote: { dx: 12, dy: 4, anchor: 'start' },
};

const COUNTY_LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  banbury: { dx: 10, dy: 4, anchor: 'start' },
  'chipping-norton': { dx: 10, dy: 4, anchor: 'start' },
  bicester: { dx: 10, dy: 4, anchor: 'start' },
  woodstock: { dx: -10, dy: -4, anchor: 'end' },
  burford: { dx: -8, dy: -6, anchor: 'end' },
  kidlington: { dx: 10, dy: -4, anchor: 'start' },
  witney: { dx: 10, dy: 0, anchor: 'start' },
  carterton: { dx: 10, dy: 10, anchor: 'start' },
  oxford: { dx: 10, dy: 5, anchor: 'start' },
  thame: { dx: 10, dy: -5, anchor: 'start' },
  wheatley: { dx: 10, dy: 5, anchor: 'start' },
  chinnor: { dx: -10, dy: 5, anchor: 'end' },
  abingdon: { dx: -10, dy: 4, anchor: 'end' },
  faringdon: { dx: 10, dy: -4, anchor: 'start' },
  watlington: { dx: 10, dy: 5, anchor: 'start' },
  didcot: { dx: -10, dy: 6, anchor: 'end' },
  wallingford: { dx: 10, dy: 5, anchor: 'start' },
  shrivenham: { dx: 10, dy: 7, anchor: 'start' },
  wantage: { dx: 10, dy: 6, anchor: 'start' },
  'henley-on-thames': { dx: -10, dy: 4, anchor: 'end' },
};

export function OxfordMap({ selectedSlug, onSelectArea, focusArea }: OxfordMapProps) {
  const isCityMicroView = Boolean(focusArea && !focusArea.isPrimaryTown);
  const areasToShow = isCityMicroView ? OXFORD_CITY_DISTRICTS : OXFORDSHIRE_AREAS;
  const activeArea = focusArea ?? areasToShow.find((a) => a.slug === selectedSlug) ?? areasToShow[0];
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activeArea.coordinates.lat},${activeArea.coordinates.lng}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {focusArea
              ? `Local Dispatch Map · ${focusArea.zoneLabel}`
              : 'Oxfordshire Dispatch Coverage (20 Towns & Postcodes)'}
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
        {isCityMicroView ? (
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
                  fill="#e10c0f"
                  fillOpacity="0.1"
                  stroke="#e10c0f"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="185"
                  y1="255"
                  x2={focusArea.mapPoint.x}
                  y2={focusArea.mapPoint.y}
                  stroke="#e10c0f"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              </g>
            )}

            {OXFORD_CITY_DISTRICTS.map((area) => {
              const isSelected = area.slug === activeArea.slug;
              const offset = CITY_LABEL_OFFSETS[area.slug] ?? { dx: 12, dy: 4, anchor: 'start' as const };
              const pillWidth = Math.round(area.name.length * 6.2 + 16);
              const rectX = offset.anchor === 'end' ? -pillWidth : 0;

              return (
                <g
                  key={area.slug}
                  transform={`translate(${area.mapPoint.x}, ${area.mapPoint.y})`}
                  className="cursor-pointer"
                  onClick={() => onSelectArea?.(area)}
                >
                  {isSelected && <circle r="18" fill="#e10c0f" fillOpacity="0.16" />}
                  <circle
                    r={isSelected ? 8 : 6}
                    fill={isSelected ? '#e10c0f' : '#012555'}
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
                      fill={isSelected ? '#012555' : '#FFFFFF'}
                      stroke={isSelected ? '#012555' : '#CBD5E1'}
                      strokeWidth="1"
                    />
                    <text
                      x={offset.anchor === 'end' ? -pillWidth + 8 : 8}
                      y="1"
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '500'}
                      fill={isSelected ? '#FFFFFF' : '#012555'}
                      fontFamily="DM Sans, sans-serif"
                    >
                      {area.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg
            viewBox="0 0 680 510"
            role="img"
            aria-label={`Interactive map of Oxfordshire showing ${activeArea.name} and all 20 covered towns`}
            className="h-auto w-full select-none"
          >
            <rect width="680" height="510" fill="#F8FAFC" />

            {/* Schematic Oxfordshire County Silhouette */}
            <path
              d="M 285 24 L 370 36 L 430 90 L 495 140 L 570 245 L 642 325 L 622 475 L 555 485 L 448 455 L 352 448 L 220 452 L 50 438 L 44 352 L 62 210 L 128 100 L 210 52 Z"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="2"
            />

            {/* Schematic Thames & Cherwell Rivers */}
            <path
              d="M 55 280 Q 170 295 295 275 T 355 320 T 450 412 T 592 476"
              fill="none"
              stroke="#DBEAFE"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 322 36 Q 332 135 342 224 T 355 282"
              fill="none"
              stroke="#DBEAFE"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Primary Road Corridors (M40, A34, A40, A420) */}
            {/* M40 */}
            <path
              d="M 332 32 L 455 165 L 478 275 L 580 355"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeDasharray="6 4"
            />
            {/* A34 */}
            <path
              d="M 440 160 L 342 224 L 340 282 L 325 348 L 362 430"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
            />
            {/* A40 */}
            <path
              d="M 65 225 L 198 250 L 355 282 L 450 290 L 565 286"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
            />
            {/* A420 */}
            <path
              d="M 55 425 L 120 355 L 235 315 L 340 285"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3"
            />
            {/* A44 */}
            <path
              d="M 165 130 L 295 198 L 355 282"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2.5"
            />

            {/* Corridor Badges */}
            <text x="415" y="122" fontSize="9.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              M40
            </text>
            <text x="315" y="385" fontSize="9.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              A34
            </text>
            <text x="155" y="236" fontSize="9.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              A40
            </text>
            <text x="165" y="330" fontSize="9.5" fontWeight="700" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              A420
            </text>

            {/* Focus / Active Dispatch Link Line */}
            {focusArea && (
              <g>
                <circle
                  cx={focusArea.mapPoint.x}
                  cy={focusArea.mapPoint.y}
                  r="42"
                  fill="#e10c0f"
                  fillOpacity="0.1"
                  stroke="#e10c0f"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {focusArea.slug !== 'oxford' && (
                  <line
                    x1="355"
                    y1="282"
                    x2={focusArea.mapPoint.x}
                    y2={focusArea.mapPoint.y}
                    stroke="#e10c0f"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                )}
              </g>
            )}

            {/* 20 Oxfordshire Town Pins */}
            {OXFORDSHIRE_AREAS.map((area) => {
              const isSelected = area.slug === activeArea.slug;
              const offset = COUNTY_LABEL_OFFSETS[area.slug] ?? { dx: 10, dy: 4, anchor: 'start' as const };
              const pillWidth = Math.round(area.name.length * 5.8 + 14);
              const rectX = offset.anchor === 'end' ? -pillWidth : 0;

              return (
                <g
                  key={area.slug}
                  transform={`translate(${area.mapPoint.x}, ${area.mapPoint.y})`}
                  className="cursor-pointer"
                  onClick={() => onSelectArea?.(area)}
                >
                  {isSelected && <circle r="15" fill="#e10c0f" fillOpacity="0.18" />}
                  <circle
                    r={isSelected ? 7.5 : area.slug === 'oxford' ? 6.5 : 5}
                    fill={isSelected ? '#e10c0f' : '#012555'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <g transform={`translate(${offset.dx}, ${offset.dy})`}>
                    <rect
                      x={rectX}
                      y="-11"
                      width={pillWidth}
                      height="17"
                      rx="3.5"
                      fill={isSelected ? '#012555' : '#FFFFFF'}
                      stroke={isSelected ? '#012555' : '#CBD5E1'}
                      strokeWidth="1"
                    />
                    <text
                      x={offset.anchor === 'end' ? -pillWidth + 7 : 7}
                      y="1"
                      fontSize="10"
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#FFFFFF' : '#012555'}
                      fontFamily="DM Sans, sans-serif"
                    >
                      {area.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-3.5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#e10c0f]" aria-hidden="true" />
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
              className="inline-flex items-center justify-center rounded-lg bg-[#012555] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#023578] transition-colors whitespace-nowrap shrink-0"
            >
              View {activeArea.name} Page
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
