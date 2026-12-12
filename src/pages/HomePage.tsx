import { ArrowRight, Check, ChevronDown, Droplets, Flame, Shield, SprayCan, Thermometer } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AccreditationBadges } from '../components/AccreditationBadges';
import { BlogVisual } from '../components/BlogVisual';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORDSHIRE_AREAS, type OxfordArea } from '../data/areas';
import { getPublishedBlogPosts } from '../data/blogPosts';
import { SITE_IMAGES } from '../data/images';
import {
  COMPANY_PHONE,
  FAQ_ITEMS,
  INSPECTION_PRICE,
  PROPERTY_PRICE_ROWS,
  SERVICE_COMPARISON_ROWS,
  TREATMENT_METHODS,
} from '../data/pricingAndFaqs';
import {
  estimateBedBugQuote,
  type QuoteEstimateInput,
  type QuotePropertySize,
  type QuoteServiceTier,
} from '../utils/seo';

export function HomePage() {
  const [selectedArea, setSelectedArea] = useState<OxfordArea>(OXFORDSHIRE_AREAS[0]);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Interactive Quote Estimator State
  const [quoteInput, setQuoteInput] = useState<QuoteEstimateInput>({
    serviceTier: 'heat_combo',
    propertySize: '2-bed',
  });
  const quoteResult = estimateBedBugQuote(quoteInput);

  // Pre-filled contact state from estimator or pricing table
  const [contactPreset, setContactPreset] = useState<{
    area?: string;
    propertySize?: string;
    message?: string;
  }>({});

  function applyPresetAndScrollToContact(packageLabel: string, message?: string) {
    setContactPreset({
      area: `${selectedArea.name} (${selectedArea.postcode})`,
      propertySize: packageLabel,
      message,
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const featuredPosts = getPublishedBlogPosts().slice(0, 3);

  function renderMethodIcon(id: 'steam' | 'chemical' | 'heat') {
    if (id === 'steam') {
      return <Droplets className="h-4 w-4 text-red-300 shrink-0" aria-hidden="true" />;
    }
    if (id === 'chemical') {
      return <SprayCan className="h-4 w-4 text-red-300 shrink-0" aria-hidden="true" />;
    }
    return <Flame className="h-4 w-4 text-red-300 shrink-0" aria-hidden="true" />;
  }

  return (
    <div className="bg-white text-[#012555]">
      {/* 1. HERO */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#e10c0f]">
                Oxford &amp; 20 Oxfordshire Areas · Steam, Chemical &amp; Heat Treatments
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#012555] sm:text-5xl leading-[1.1]">
                Bed Bug Control in Oxford — Steam, Chemical &amp; Heat Treatments
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Professional bed bug inspection and complete multi-method eradication across Oxford. We deliver precision
                dry steam, targeted chemical treatments, and 56°C whole-room heat programmes tailored to your room,
                home, or HMO—with fixed transparent prices and unmarked vehicles.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e10c0f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap"
                >
                  <span>Book Inspection or Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#prices"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('prices')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#012555] hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  View Oxford Prices
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span>NPTA-member, BASIS PROMPT-registered technicians</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{COMPANY_PHONE}</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>Prices not subject to VAT</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 flex flex-col">
                <div className="flex-1 min-h-[260px] overflow-hidden bg-slate-100">
                  <img
                    src={SITE_IMAGES.heroHeatMachine.src}
                    alt={SITE_IMAGES.heroHeatMachine.alt}
                    title={SITE_IMAGES.heroHeatMachine.description}
                    aria-describedby="home-hero-photo-desc"
                    width={SITE_IMAGES.heroHeatMachine.width}
                    height={SITE_IMAGES.heroHeatMachine.height}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption
                  id="home-hero-photo-desc"
                  className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-600"
                >
                  {SITE_IMAGES.heroHeatMachine.description}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4 sm:gap-8">
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">3 Methods</p>
              <p className="mt-1 text-sm text-slate-600">Steam, chemical &amp; heat protocols</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">£120</p>
              <p className="mt-1 text-sm text-slate-600">Full Oxford bed bug inspection</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">3 Months</p>
              <p className="mt-1 text-sm text-slate-600">Written warranty on Heat plans</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">Unmarked</p>
              <p className="mt-1 text-sm text-slate-600">Discreet Oxford fleet vans</p>
            </div>
          </div>
        </div>
      </section>

      <AccreditationBadges />

      {/* 2. OUR 3 BED BUG TREATMENTS (STEAM, CHEMICAL & HEAT) */}
      <section id="treatments" className="scroll-mt-16 border-b border-[#1a4d8f] bg-[#012555] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-medium text-red-300">Complete In-House Capabilities</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Steam, Chemical &amp; Heat Treatments Under One Roof
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-200">
                  Every property layout and infestation stage responds best to the right combination of methods. Unlike
                  single-method contractors, Oxfordshire Bed Bugs Control performs commercial dry steam, residual chemical
                  treatment, and 56°C convective heating in-house.
                </p>
              </div>

              <figure className="overflow-hidden rounded-xl border border-[#1a4d8f] bg-[#06326b]">
                <img
                  src={SITE_IMAGES.processThermalMonitoring.src}
                  alt={SITE_IMAGES.processThermalMonitoring.alt}
                  title={SITE_IMAGES.processThermalMonitoring.description}
                  aria-describedby="home-process-photo-desc"
                  width={SITE_IMAGES.processThermalMonitoring.width}
                  height={SITE_IMAGES.processThermalMonitoring.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption id="home-process-photo-desc" className="border-t border-[#1a4d8f] p-5">
                  <p className="text-sm font-semibold tracking-[0.01em] text-white">
                    Targeted Multi-Method Eradication
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {SITE_IMAGES.processThermalMonitoring.description}
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {TREATMENT_METHODS.map((method, index) => (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-xl border border-[#1a4d8f] bg-[#06326b] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {renderMethodIcon(method.id)}
                      <span className="font-mono text-xs font-semibold text-red-300 tabular-nums">
                        {method.num}.
                      </span>
                      <h3 className="text-lg font-bold tracking-[0.01em] text-white">{method.name}</h3>
                    </div>
                    <span className="font-mono text-xs text-slate-300">{method.temperatureOrType}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-200">{method.summary}</p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-[#1a4d8f] pt-4 text-xs text-slate-200 sm:grid-cols-1">
                    {method.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 text-red-300 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TREATMENT PLANS COMPARISON (STEAM & CHEMICAL VS HEAT, STEAM & CHEMICAL) */}
      <section id="our-approach" className="scroll-mt-16 border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#e10c0f]">How Our Programmes Work Together</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Choosing Between Inspection, Steam &amp; Chemical, or Heat, Steam &amp; Chemical
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Because we deliver all three treatment disciplines ourselves, we match the plan to your infestation level,
              property layout, and budget—whether you want a diagnostic £120 inspection first, a direct Steam &amp;
              Chemical service, or our full triple-method Heat, Steam &amp; Chemical programme with follow-up and a
              3-month warranty.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-5 py-4 font-semibold text-[#012555]">Service Feature</th>
                  <th className="px-5 py-4 font-semibold text-[#012555]">Inspection (£120)</th>
                  <th className="bg-slate-100/70 px-5 py-4 font-semibold text-[#012555]">
                    Steam &amp; Chemical (From £220)
                  </th>
                  <th className="bg-red-50/70 px-5 py-4 font-semibold text-[#012555]">
                    Heat, Steam &amp; Chemical (From £650)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SERVICE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor} className="align-top">
                    <td className="px-5 py-4 font-medium text-[#012555]">{row.factor}</td>
                    <td className="px-5 py-4 text-slate-600">{row.inspection}</td>
                    <td className="bg-slate-50/50 px-5 py-4 text-slate-700">{row.steamChemical}</td>
                    <td className="bg-red-50/30 px-5 py-4 text-[#012555] font-medium">{row.heatCombo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2.5 text-[#012555]">
                <Thermometer className="h-5 w-5 text-[#e10c0f]" aria-hidden="true" />
                <h3 className="text-lg font-semibold">When Steam &amp; Chemical Works Best</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Starting at £220 for a single room and £420–£760 for 1–4 bedroom properties, our Steam &amp; Chemical
                protocol includes 2 visits spaced 14 days apart so any eggs hatching after the first visit are cleared
                on the follow-up treatment alongside 160°C+ dry steam and residual insecticide barriers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2.5 text-[#012555]">
                <Shield className="h-5 w-5 text-[#e10c0f]" aria-hidden="true" />
                <h3 className="text-lg font-semibold">When Heat, Steam &amp; Chemical Is Recommended</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                For deep-seated infestations across floorboards, wall voids, or multiple bedrooms—or when landlords and
                families want complete certainty—adding 56°C whole-room heat plus steam, chemical, follow-up, and a
                3-month written warranty provides maximum protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRICES & INTERACTIVE QUOTE ESTIMATOR */}
      <section id="prices" className="scroll-mt-16 border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#e10c0f]">Transparent Oxford Pricing</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
                Fixed Inspection &amp; Bed Bug Treatment Prices
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every treatment price below is transparent and final—
                <strong className="font-semibold text-[#012555]">prices are not subject to VAT.</strong> Choose a
                diagnostic inspection, a Steam &amp; Chemical package, or a Heat, Steam &amp; Chemical package.
              </p>
            </div>
          </div>

          {/* Standalone £120 Inspection Card */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#e10c0f]">Diagnostic Property Survey</p>
                <h3 className="mt-1 text-xl font-bold text-[#012555]">{INSPECTION_PRICE.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{INSPECTION_PRICE.description}</p>
              </div>
              <div className="flex flex-col items-start gap-3 sm:items-end shrink-0">
                <div className="sm:text-right">
                  <p className="font-mono text-3xl font-bold text-[#012555] tabular-nums">
                    {INSPECTION_PRICE.priceDisplay}
                  </p>
                  <p className="text-xs text-slate-500">Not subject to VAT</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    applyPresetAndScrollToContact(
                      INSPECTION_PRICE.packageLabel,
                      'Requesting a £120 Bed Bug Inspection in Oxford.'
                    )
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#012555] hover:border-[#e10c0f] hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Book Inspection — £120
                </button>
              </div>
            </div>
          </div>

          {/* Complete 5-Size x 2-Tier Price Matrix */}
          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#012555] text-white">
                  <th className="px-5 py-4 font-semibold">Property Size</th>
                  <th className="px-5 py-4 font-semibold">Steam &amp; Chemical</th>
                  <th className="bg-[#06326b] px-5 py-4 font-semibold">
                    Heat, Steam &amp; Chemical
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PROPERTY_PRICE_ROWS.map((row) => (
                  <tr key={row.sizeId} className="align-middle hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-5">
                      <p className="font-bold text-[#012555]">{row.label}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{row.sublabel}</p>
                    </td>
                    <td className="px-5 py-5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-mono text-xl font-bold text-[#012555] tabular-nums">
                            {row.steamChemical.priceDisplay}
                          </p>
                          <p className="text-xs text-slate-600">{row.steamChemical.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            applyPresetAndScrollToContact(
                              row.steamChemical.packageLabel,
                              `Selected package: ${row.steamChemical.packageLabel}`
                            )
                          }
                          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#012555] hover:border-[#e10c0f] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                        >
                          Select {row.steamChemical.priceDisplay}
                        </button>
                      </div>
                    </td>
                    <td className="bg-red-50/25 px-5 py-5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-mono text-xl font-bold text-[#e10c0f] tabular-nums">
                            {row.heatCombo.priceDisplay}
                          </p>
                          <p className="text-xs font-medium text-[#012555]">{row.heatCombo.summary}</p>
                          {row.heatCombo.warranty && (
                            <p className="text-xs font-semibold text-[#e10c0f]">{row.heatCombo.warranty}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            applyPresetAndScrollToContact(
                              row.heatCombo.packageLabel,
                              `Selected package: ${row.heatCombo.packageLabel}`
                            )
                          }
                          className="inline-flex items-center justify-center rounded-lg bg-[#e10c0f] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap shrink-0"
                        >
                          Select {row.heatCombo.priceDisplay}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-center text-xs font-semibold text-[#012555]">
            Prices are not subject to VAT. Zero hidden weekend or callout fees across Oxford (OX1–OX4).
          </p>

          {/* Interactive Quote Selector */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-[#012555]">Quick Package &amp; Price Calculator</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Pick your treatment method and property size to check the exact VAT-free price and pre-fill your
                    booking request.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="est-service" className="block text-xs font-medium text-slate-700">
                      Service Option
                    </label>
                    <select
                      id="est-service"
                      value={quoteInput.serviceTier}
                      onChange={(e) =>
                        setQuoteInput((prev) => ({
                          ...prev,
                          serviceTier: e.target.value as QuoteServiceTier,
                        }))
                      }
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#012555]"
                    >
                      <option value="inspection">Inspection (£120)</option>
                      <option value="steam_chemical">Steam &amp; Chemical (From £220)</option>
                      <option value="heat_combo">Heat, Steam &amp; Chemical (From £650)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="est-size" className="block text-xs font-medium text-slate-700">
                      Property Size
                    </label>
                    <select
                      id="est-size"
                      value={quoteInput.propertySize}
                      disabled={quoteInput.serviceTier === 'inspection'}
                      onChange={(e) =>
                        setQuoteInput((prev) => ({
                          ...prev,
                          propertySize: e.target.value as QuotePropertySize,
                        }))
                      }
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#012555] disabled:bg-slate-100 disabled:text-slate-500"
                    >
                      <option value="1-room">1 Room / Studio</option>
                      <option value="1-bed">1-Bed Property</option>
                      <option value="2-bed">2-Bed Property</option>
                      <option value="3-bed">3-Bed Property</option>
                      <option value="4-bed">4-Bed Property</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#1a4d8f] bg-[#012555] p-6 text-white">
                <p className="text-xs font-medium text-slate-300">Exact Fixed Price (No VAT)</p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-white" data-testid="estimator-price">
                  £{quoteResult.estimatedPriceGbp.toLocaleString('en-GB')}
                </p>
                <p className="mt-2 text-xs text-slate-200">{quoteResult.methodsLabel}</p>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-red-300 font-medium">
                  <span>{quoteResult.visitsLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{quoteResult.warrantyLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    applyPresetAndScrollToContact(
                      quoteResult.packageLabel,
                      `Calculator selection: ${quoteResult.packageLabel} (not subject to VAT)`
                    )
                  }
                  className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#e10c0f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap"
                >
                  Lock In This Price
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AREAS COVERED (20 OXFORDSHIRE TOWNS) */}
      <section id="areas-covered" className="scroll-mt-16 border-b border-[#1a4d8f] bg-[#012555] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-red-300">Oxfordshire-Wide Dispatch (20 Towns &amp; Postcodes)</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Local Bed Bug Control Across Oxfordshire
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Select any Oxfordshire town on our dispatch map or grid below to view its dedicated local page, postcode
                sectors, housing-stock guidance, and fast response timings.
              </p>
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-300 hover:text-red-200 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>All Oxfordshire Areas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <OxfordMap selectedSlug={selectedArea.slug} onSelectArea={setSelectedArea} />
            </div>

            <div className="lg:col-span-4 rounded-xl border border-[#1a4d8f] bg-[#06326b] p-6 space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold text-red-300">
                  Selected Area · {selectedArea.postcode}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">{selectedArea.name}</h3>
                <p className="mt-1 text-xs text-slate-300">
                  {selectedArea.zoneLabel} · {selectedArea.responseTime} dispatch
                </p>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">{selectedArea.heroSummary}</p>
              <div className="border-t border-[#1a4d8f] pt-3 text-xs text-slate-200 space-y-1.5">
                <p>
                  <strong className="font-semibold text-white">Properties:</strong> {selectedArea.propertyProfile}
                </p>
                <p>
                  <strong className="font-semibold text-white">Postcodes:</strong>{' '}
                  {selectedArea.postcodesCovered.join(', ')}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  to={`/areas/${selectedArea.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e10c0f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors"
                >
                  <span>Open {selectedArea.name} Local Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    applyPresetAndScrollToContact(
                      quoteResult.packageLabel,
                      `Enquiry for ${selectedArea.name} (${selectedArea.postcode}) bed bug treatment.`
                    )
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-[#285da1] bg-[#012555] px-4 py-2 text-xs font-medium text-slate-200 hover:bg-[#0a3c7d] transition-colors"
                >
                  Book in {selectedArea.name}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
            {OXFORDSHIRE_AREAS.map((area, index) => {
              const isSelected = area.slug === selectedArea.slug;
              return (
                <div
                  key={area.slug}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    isSelected
                      ? 'border-[#e10c0f] bg-[#0a3c7d] ring-1 ring-[#e10c0f]'
                      : 'border-[#1a4d8f] bg-[#06326b] hover:border-[#285da1]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                      <span className="font-mono font-semibold text-red-300">
                        {index + 1}. {area.postcode}
                      </span>
                      <span className="font-mono tabular-nums">{area.responseTime}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold tracking-[0.01em] text-white">
                      <Link
                        to={`/areas/${area.slug}`}
                        className="hover:text-red-300 transition-colors"
                        onMouseEnter={() => setSelectedArea(area)}
                      >
                        {area.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200 line-clamp-2">
                      {area.propertyProfile}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#1a4d8f] pt-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedArea(area)}
                      className="text-xs font-medium text-slate-300 hover:text-white"
                    >
                      Pin on Map
                    </button>
                    <Link
                      to={`/areas/${area.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-300 hover:text-red-200 hover:underline underline-offset-4"
                    >
                      <span>Local Guide</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FAQS */}
      <section id="faqs" className="scroll-mt-16 border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#e10c0f]">Frequently Asked Questions</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Everything You Need to Know Before Booking
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-base font-semibold text-[#012555]">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#e10c0f]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. BLOG PREVIEW */}
      <section id="blog" className="scroll-mt-16 border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#e10c0f]">Oxfordshire Bed Bugs Control Knowledge Base</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
                Guides on Steam, Chemical &amp; Heat Bed Bug Control
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Read our practical guides written by Oxford technicians covering dry steam, chemical barriers, 56°C
                thermal treatment, HMO rules, and bedroom preparation.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#012555] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Blog Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="group flex flex-col justify-between">
                <div>
                  <Link to={`/blog/${post.slug}`} className="block">
                    <BlogVisual post={post} />
                  </Link>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#012555] group-hover:text-[#e10c0f] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e10c0f] hover:underline underline-offset-4"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT */}
      <ContactSection
        defaultArea={contactPreset.area}
        defaultPropertySize={contactPreset.propertySize}
        defaultMessage={contactPreset.message}
      />
    </div>
  );
}
