import { ArrowRight, Check, ChevronDown, Flame, Shield, Thermometer, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogVisual } from '../components/BlogVisual';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORD_AREAS, type OxfordArea } from '../data/areas';
import { BLOG_POSTS } from '../data/blogPosts';
import { COMPARISON_ROWS, FAQ_ITEMS, PRICING_TIERS } from '../data/pricingAndFaqs';
import { estimateHeatTreatmentQuote, type QuoteEstimateInput } from '../utils/seo';

export function HomePage() {
  const [selectedArea, setSelectedArea] = useState<OxfordArea>(OXFORD_AREAS[0]);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Interactive Quote Estimator State
  const [quoteInput, setQuoteInput] = useState<QuoteEstimateInput>({
    bedrooms: 2,
    propertyType: 'residential',
    severity: 'early',
  });
  const quoteResult = estimateHeatTreatmentQuote(quoteInput);

  // Pre-filled contact state from estimator or pricing card
  const [contactPreset, setContactPreset] = useState<{
    area?: string;
    propertySize?: string;
    message?: string;
  }>({});

  function applyPresetAndScrollToContact(propertySize: string, message?: string) {
    setContactPreset({
      area: `${selectedArea.name} (${selectedArea.postcode})`,
      propertySize,
      message,
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="bg-white text-[#012555]">
      {/* 1. HERO */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#e10c0f]">
                Oxford & Oxfordshire (OX1–OX4) · Chemical-Free · Single Visit
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#012555] sm:text-5xl leading-[1.1]">
                Bed Bug Heat Treatment in Oxford — Eradicated in One Visit
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Controlled 56°C convective thermal remediation destroys adult bed bugs, nymphs, and unhatched eggs
                deep inside mattresses, bed frames, and skirting boards in 4–6 hours. Zero toxic sprays, unmarked
                vehicles, and a 12-week written guarantee.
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
                  <span>Book Same-Day Survey</span>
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
                <span>BPCA Compliant Technicians</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>Sleep in Your Bed Tonight</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">01865 509 412</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src="/src/assets/images/hero_heat_machine_1796819964669.jpg"
                  alt="Oxfordshire Bed Bugs Control technician calibrating a commercial industrial bed bug heat treatment machine with insulated thermal ducting in an Oxford bedroom"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4-column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4 sm:gap-8">
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">56°C</p>
              <p className="mt-1 text-sm text-slate-600">Lethal convective core heat</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">1 Visit</p>
              <p className="mt-1 text-sm text-slate-600">100% egg, nymph & adult kill</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">12 Weeks</p>
              <p className="mt-1 text-sm text-slate-600">Written clearance guarantee</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#012555] tabular-nums sm:text-3xl">Unmarked</p>
              <p className="mt-1 text-sm text-slate-600">Discreet Oxford fleet vans</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW BEDBUG HEAT TREATMENT WORKS */}
      <section id="heat-treatment" className="scroll-mt-16 border-b border-[#1a4d8f] bg-[#012555] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#1a4d8f] bg-[#06326b]">
                <img
                  src="/src/assets/images/process_thermal_monitoring_1796816456313.jpg"
                  alt="Technician inspecting bedroom skirting board with thermal imaging camera in Oxford"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#1a4d8f] p-5">
                  <p className="text-sm font-semibold tracking-[0.01em] text-white">Real-Time Wireless Telemetry</p>
                  <p className="mt-1 text-sm text-slate-200">
                    Up to 10 wireless thermal probes verify deep mattress seams, timber bed joints, and skirting
                    cavities hold 52°C–60°C for a full 90-minute dwell window.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-medium text-red-300">How Thermal Remediation Works</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Engineered to Reach Every Hiding Place in One Afternoon
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-200">
                  Unlike surface sprays that insects avoid or resist, dry convective heat saturates every cubic metre
                  of the room—including behind period plasterwork, inside pocket springs, and beneath floorboards.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {[
                  {
                    num: '01',
                    title: 'Thermal Scoping & Sensor Setup',
                    text: 'We inspect adjoining rooms and place wireless thermocouples inside the coldest mattress and skirting spots.',
                  },
                  {
                    num: '02',
                    title: 'Controlled Ramp to 56°C',
                    text: 'High-airflow electric heaters circulate clean dry air evenly, preventing cool pockets without scorching wood.',
                  },
                  {
                    num: '03',
                    title: '90-Minute Lethal Soak',
                    text: 'Once the coldest probe exceeds 52°C, proteins inside adults, nymphs, and unhatched eggs coagulate irreversibly.',
                  },
                  {
                    num: '04',
                    title: 'Same-Evening Safe Return',
                    text: 'Rooms cool naturally within an hour. Zero chemical residue means babies and pets sleep safely the same night.',
                  },
                ].map((step, index) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="rounded-xl border border-[#1a4d8f] bg-[#06326b] p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-red-300 tabular-nums">{step.num}.</p>
                    <h3 className="mt-1.5 text-base font-semibold tracking-[0.01em] text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HEAT VS CHEMICAL */}
      <section id="heat-vs-chemical" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#e10c0f]">Heat vs Chemical Comparison</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Why Oxford Homeowners Choose Heat Over Chemical Sprays
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Over 75% of UK urban bed bug strains now resist standard pyrethroid insecticides, and liquid sprays
              cannot penetrate sealed eggs. Thermal treatment solves the entire infestation in one scheduled day.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-5 py-4 font-semibold text-[#012555]">Comparison Factor</th>
                  <th className="bg-red-50/70 px-5 py-4 font-semibold text-[#012555]">
                    <span className="inline-flex items-center gap-2">
                      <Flame className="h-4 w-4 text-[#e10c0f]" aria-hidden="true" />
                      56°C Thermal Heat Treatment
                    </span>
                  </th>
                  <th className="px-5 py-4 font-semibold text-slate-700">Traditional Chemical Sprays</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="px-5 py-4 font-medium text-[#012555]">{row.criterion}</td>
                    <td className="bg-red-50/30 px-5 py-4 text-slate-800">
                      <div className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="font-medium text-[#012555]">{row.heat}</p>
                          <p className="mt-0.5 text-xs font-medium text-[#e10c0f]">{row.heatAdvantage}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <X className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>{row.chemical}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2.5 text-[#012555]">
                <Shield className="h-5 w-5 text-[#e10c0f]" aria-hidden="true" />
                <h3 className="text-lg font-semibold">Keep Your Mattresses & Upholstered Furniture</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Traditional spray contractors routinely tell households to discard expensive mattresses and divan beds.
                Thermal heat penetrates right to the core of pocket springs and hardwood slats—saving you £1,000+ in
                replacement costs.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2.5 text-[#012555]">
                <Thermometer className="h-5 w-5 text-[#e10c0f]" aria-hidden="true" />
                <h3 className="text-lg font-semibold">Zero Pesticides for Children, Pets & Asthma</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                No neurotoxic residual sprays, aerosols, or lingering chemical odours touch your sheets or carpets. Once
                rooms cool back to ambient temperature, babies, dogs, and allergy sufferers can enter immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRICES & INTERACTIVE QUOTE ESTIMATOR */}
      <section id="prices" className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#e10c0f]">Transparent Oxford Pricing</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Fixed-Price Bed Bug Heat Treatment Packages
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Bed bug heat treatment in Oxford starts from £220. All packages include wireless thermal probe
              monitoring, unmarked van attendance across OX1–OX4, post-treatment verification, and our 12-week written
              clearance warranty.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 ${
                  tier.recommended ? 'border-[#e10c0f] ring-1 ring-[#e10c0f]' : 'border-slate-200'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {tier.recommended ? 'Most Popular · ' : ''}
                    {tier.duration}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#012555]">{tier.title}</h3>
                  <p className="mt-2 font-mono text-3xl font-bold text-[#012555] tabular-nums">
                    {tier.priceDisplay}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{tier.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-700">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    applyPresetAndScrollToContact(
                      tier.id === '1-bed'
                        ? 'Single Room / Studio (From £220)'
                        : tier.id === '2-bed'
                        ? '2 Bedroom Home or Flat (£450)'
                        : tier.id === '3-bed'
                        ? '3 Bedroom Family House (£650)'
                        : '4+ Bed / Student HMO & Hotel (From £895)',
                      `Selected package: ${tier.title} (${tier.priceDisplay})`
                    )
                  }
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    tier.recommended
                      ? 'bg-[#e10c0f] text-white hover:bg-[#b80a0d]'
                      : 'border border-slate-300 bg-white text-[#012555] hover:bg-slate-50'
                  }`}
                >
                  Book This Package
                </button>
              </div>
            ))}
          </div>

          {/* Interactive Quote Estimator */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-[#012555]">Instant Oxford Heat Treatment Estimator</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Configure your property layout to see heater capacity, sensor count, and estimated fixed fee.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="est-bedrooms" className="block text-xs font-medium text-slate-700">
                      Bedrooms to Treat
                    </label>
                    <select
                      id="est-bedrooms"
                      value={quoteInput.bedrooms}
                      onChange={(e) => setQuoteInput((prev) => ({ ...prev, bedrooms: Number(e.target.value) }))}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#012555]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="est-type" className="block text-xs font-medium text-slate-700">
                      Property Type
                    </label>
                    <select
                      id="est-type"
                      value={quoteInput.propertyType}
                      onChange={(e) =>
                        setQuoteInput((prev) => ({
                          ...prev,
                          propertyType: e.target.value as QuoteEstimateInput['propertyType'],
                        }))
                      }
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#012555]"
                    >
                      <option value="residential">Home / Flat</option>
                      <option value="hmo">Student HMO</option>
                      <option value="hotel">Hotel / Guesthouse</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="est-severity" className="block text-xs font-medium text-slate-700">
                      Infestation Stage
                    </label>
                    <select
                      id="est-severity"
                      value={quoteInput.severity}
                      onChange={(e) =>
                        setQuoteInput((prev) => ({
                          ...prev,
                          severity: e.target.value as QuoteEstimateInput['severity'],
                        }))
                      }
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#012555]"
                    >
                      <option value="early">Early (1 bed area)</option>
                      <option value="moderate">Moderate (2+ spots)</option>
                      <option value="severe">Established / Heavy</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#1a4d8f] bg-[#012555] p-6 text-white">
                <p className="text-xs font-medium text-slate-300">Estimated Fixed Price</p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-white" data-testid="estimator-price">
                  £{quoteResult.estimatedPriceGbp}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-200 font-mono tabular-nums">
                  <span>{quoteResult.durationHours}</span>
                  <span aria-hidden="true">·</span>
                  <span>{quoteResult.heatersDeployed} convective units</span>
                  <span aria-hidden="true">·</span>
                  <span>{quoteResult.wirelessProbes} probes</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    applyPresetAndScrollToContact(
                      quoteInput.bedrooms === 1
                        ? 'Single Room / Studio (From £220)'
                        : quoteInput.bedrooms === 2
                        ? '2 Bedroom Home or Flat (£450)'
                        : quoteInput.bedrooms === 3
                        ? '3 Bedroom Family House (£650)'
                        : '4+ Bed / Student HMO & Hotel (From £895)',
                      `Quote Estimator: ${quoteInput.bedrooms} bedrooms (${quoteInput.propertyType}, ${quoteInput.severity}) — Est. £${quoteResult.estimatedPriceGbp}`
                    )
                  }
                  className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#e10c0f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap"
                >
                  Lock In This Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AREAS COVERED (OXFORD MICRO-ZONES) */}
      <section id="areas-covered" className="border-b border-[#1a4d8f] bg-[#012555] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-red-300">Oxford Micro-Zone Coverage</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Local Bed Bug Heat Treatment Across Oxford
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Select any Oxford district on our dispatch map or below to view its dedicated local page, postcode
                coverage, housing-stock guidance, and integrated street map.
              </p>
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-300 hover:text-red-200 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>All Oxford Areas Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <OxfordMap selectedSlug={selectedArea.slug} onSelectArea={setSelectedArea} />
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OXFORD_AREAS.map((area) => {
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
                        <span className="font-mono font-semibold text-red-300">{area.postcode}</span>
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
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-200 line-clamp-2">
                        {area.propertyProfile}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#1a4d8f] pt-3">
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
        </div>
      </section>

      {/* 5. FAQS */}
      <section id="faqs" className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#e10c0f]">Frequently Asked Questions</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Everything You Need to Know Before Treatment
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

      {/* 6. BLOG PREVIEW */}
      <section id="blog" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#e10c0f]">Oxfordshire Bed Bugs Control Knowledge Base</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
                Guides on Bed Bug Heat Treatment & Prevention
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Read our in-depth SEO guides written by Oxford thermal specialists covering preparation, landlord HMO
                rules, spray resistance, and inspection tips.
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

      {/* 7. CONTACT */}
      <ContactSection
        defaultArea={contactPreset.area}
        defaultPropertySize={contactPreset.propertySize}
        defaultMessage={contactPreset.message}
      />
    </div>
  );
}
