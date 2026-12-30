import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SolarSavingsCalculator } from '../components/SolarSavingsCalculator';
import { ConsultationBookingForm } from '../components/ConsultationBookingForm';
import {
  GENERATED_IMAGES,
  TESTIMONIALS,
  type CalculatorEstimate,
  type ConsultationBooking,
  type ConsultationServiceType,
  type PageId,
  type PortfolioProject,
  type ProjectCategory,
  type PropertyType,
} from '../data/store';

interface HomePageProps {
  portfolio: PortfolioProject[];
  bookings: ConsultationBooking[];
  onCreateBooking: (booking: ConsultationBooking) => void;
  onNavigate: (page: PageId) => void;
  attachedEstimate: CalculatorEstimate | null;
  onApplyEstimate: (estimate: CalculatorEstimate) => void;
  onClearEstimate: () => void;
  bookingServicePreset?: ConsultationServiceType;
  bookingPropertyPreset?: PropertyType;
}

const PORTFOLIO_FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'Solar Systems',
  'Inverter & Battery',
  'Wind & Hybrid',
  'Energy Audit',
];

export function HomePage({
  portfolio,
  bookings,
  onCreateBooking,
  onNavigate,
  attachedEstimate,
  onApplyEstimate,
  onClearEstimate,
  bookingServicePreset,
  bookingPropertyPreset,
}: HomePageProps) {
  const [selectedFilter, setSelectedFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects = useMemo(() => {
    const filtered =
      selectedFilter === 'All'
        ? portfolio
        : portfolio.filter((p) => p.category === selectedFilter);
    return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [portfolio, selectedFilter]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-white border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-[#8F6811]">
                Ikorodu &amp; Lagos State · Solar, Inverter &amp; Wind Power
              </p>

              <h1 className="font-display font-semibold text-[#0D3B2C] tracking-tight leading-[1.08] text-[clamp(2.25rem,4vw,3.6rem)]">
                Quiet, dependable clean energy built for Nigerian homes and businesses
              </h1>

              <p className="text-base leading-relaxed text-[#4B5B52] max-w-[54ch]">
                Beautiful Gate Solar designs and installs Tier-1 solar panel arrays, pure sine-wave
                inverters, lithium battery banks, and wind-hybrid systems—engineered to eliminate
                fuel dependency and keep your power steady day and night.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('book-consultation')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-md bg-[#0D3B2C] text-white text-sm font-semibold hover:bg-[#14503C] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Book Site Inspection</span>
                  <ArrowRight className="w-4 h-4 text-[#E4BD57]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('solar-calculator')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#0D3B2C] hover:text-[#B0821A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Estimate Solar Savings</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6">
              <SafeImage
                src={GENERATED_IMAGES.heroSolarLagos}
                alt="Modern residential house in Lagos Nigeria fitted with sleek black monocrystalline solar panels and lush green garden landscaping"
                fallbackTitle="Beautiful Gate Solar Residential Installation"
                loading="eager"
                containerClassName="relative overflow-hidden rounded-xl bg-[#E8F1EC] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Full-width 4-column proof strip below hero split */}
          <div className="mt-10 pt-8 border-t border-[#DBE2DC] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tabular-nums">
                180+
              </p>
              <p className="text-sm text-[#4B5B52] mt-1">
                Installations across Ikorodu &amp; Lagos
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tabular-nums">
                25 yrs
              </p>
              <p className="text-sm text-[#4B5B52] mt-1">
                Tier-1 solar panel output warranty
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tabular-nums">
                Up to 86%
              </p>
              <p className="text-sm text-[#4B5B52] mt-1">
                Typical monthly fuel cost reduction
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tabular-nums">
                48 hrs
              </p>
              <p className="text-sm text-[#4B5B52] mt-1">
                Average site audit turnaround time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES OVERVIEW (Asymmetric Editorial Bento) */}
      <section className="bg-[#F7F8F5] py-16 lg:py-20 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-medium text-[#8F6811]">What We Engineer &amp; Install</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
                Complete solar, inverter, battery, and wind power solutions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D3B2C] hover:text-[#B0821A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore full services &amp; pricing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Card 1 */}
            <article className="lg:col-span-7 bg-white border border-[#DBE2DC] rounded-xl overflow-hidden flex flex-col">
              <SafeImage
                src={GENERATED_IMAGES.windSolarHybrid}
                alt="Commercial green energy building featuring rooftop solar panels and a white wind turbine"
                containerClassName="aspect-[16/9] overflow-hidden bg-[#E8F1EC]"
              />
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-[#4B5B52]">
                    01 · Solar &amp; Wind Hybrid Power
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#0D3B2C]">
                    High-yield solar arrays and coastal wind hybrid systems
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5B52]">
                    Custom-angled monocrystalline rooftop arrays for residences and offices, paired
                    with small-scale wind turbine integration for breeze-rich Ikorodu lagoon and
                    coastal commercial properties.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D3B2C] hover:text-[#B0821A] transition-colors w-fit cursor-pointer"
                >
                  <span>View solar &amp; wind options</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Marquee Card 2 */}
            <article className="lg:col-span-5 bg-white border border-[#DBE2DC] rounded-xl overflow-hidden flex flex-col">
              <SafeImage
                src={GENERATED_IMAGES.inverterBatteryRoom}
                alt="Clean indoor wall-mounted hybrid solar inverters and stacked LiFePO4 lithium battery packs"
                containerClassName="aspect-[4/3] overflow-hidden bg-[#E8F1EC]"
              />
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-[#4B5B52]">
                    02 · Inverters &amp; Battery Storage
                  </p>
                  <h3 className="text-xl font-semibold text-[#0D3B2C]">
                    Pure sine-wave inverters &amp; long-life LiFePO4 banks
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5B52]">
                    Safe, silent overnight storage built for 6,000+ cycles with neat conduit wiring,
                    surge arrestors, and automatic changeover protection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D3B2C] hover:text-[#B0821A] transition-colors w-fit cursor-pointer"
                >
                  <span>Compare inverter packages</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Bottom Two Numbered Service Rows */}
            <article className="lg:col-span-6 bg-white border border-[#DBE2DC] rounded-xl p-6 sm:p-7 space-y-2.5">
              <p className="text-xs text-[#4B5B52]">03 · Professional Installation &amp; Maintenance</p>
              <h3 className="text-xl font-semibold text-[#0D3B2C]">
                COREN-guided installation &amp; annual preventive care
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5B52]">
                Every mount, earthing rod, and DC breaker is installed cleanly by trained
                technicians, backed by scheduled panel cleaning, Harmattan dust care, and battery
                health diagnostics.
              </p>
            </article>

            <article className="lg:col-span-6 bg-white border border-[#DBE2DC] rounded-xl p-6 sm:p-7 space-y-2.5">
              <p className="text-xs text-[#4B5B52]">04 · Energy Auditing</p>
              <h3 className="text-xl font-semibold text-[#0D3B2C]">
                Accurate load profiling before you spend on hardware
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5B52]">
                We measure appliance draw, peak surges, and roof shading across your home, office,
                or workshop so your system is properly sized with clear return on investment.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO (LIVE FROM CMS) */}
      <section id="portfolio" className="bg-white py-16 lg:py-20 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#8F6811]">Recent Installations</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
                Powering homes, offices, and businesses in Lagos
              </h2>
              <p className="text-sm text-[#4B5B52]">
                Updated directly from our Portfolio CMS. Select a category below to filter completed
                work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F7F5] rounded-lg w-fit">
              {PORTFOLIO_FILTERS.map((cat) => {
                const active = selectedFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0D3B2C] shadow-xs'
                        : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="border border-dashed border-[#C9D3CB] rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#0D3B2C]">
                No portfolio projects match this category yet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('cms')}
                className="text-sm font-semibold text-[#8F6811] hover:text-[#0D3B2C] cursor-pointer"
              >
                Add a project in Portfolio CMS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.slice(0, 6).map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#DBE2DC] rounded-xl overflow-hidden flex flex-col hover:border-[#B6C5B9] transition-colors"
                >
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt || project.title}
                    fallbackTitle={project.title}
                    containerClassName="aspect-[4/3] overflow-hidden bg-[#E8F1EC]"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-xs text-[#4B5B52]">
                        {project.category} · {project.capacity} · {project.year}
                      </p>
                      <h3 className="text-lg font-semibold text-[#0D3B2C] leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#4B5B52] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#EBF0EC] flex items-center justify-between gap-3 text-xs">
                      <span className="font-medium text-[#0D3B2C]">{project.location}</span>
                      <span className="text-[#8F6811] font-medium text-right">
                        {project.outcome}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* INTERACTIVE SOLAR SAVINGS CALCULATOR */}
      <section
        id="solar-calculator"
        className="bg-[#F7F8F5] py-16 lg:py-20 border-b border-[#E6ECE7] scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Solar Savings Calculator</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
              Estimate your monthly savings and ideal system size
            </h2>
            <p className="text-sm sm:text-base text-[#4B5B52]">
              Adjust your monthly electricity and generator spend to preview a recommended panel
              array, lithium battery bank, and payback timeframe for Lagos State.
            </p>
          </div>

          <SolarSavingsCalculator
            onApplyEstimate={(est) => {
              onApplyEstimate(est);
              scrollToSection('book-consultation');
            }}
          />
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Client Voices</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
              Trusted by homeowners and businesses across Ikorodu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-[#F7F8F5] border border-[#DBE2DC] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Quote className="w-6 h-6 text-[#C99726]" aria-hidden="true" />
                  <blockquote className="text-sm leading-relaxed text-[#18261F]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-[#DBE2DC] space-y-1">
                  <p className="text-sm font-semibold text-[#0D3B2C]">{item.name}</p>
                  <p className="text-xs text-[#4B5B52]">
                    {item.role} · {item.organization}
                  </p>
                  <p className="text-xs font-medium text-[#8F6811] pt-1">
                    {item.outcome} · {item.location}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ONLINE CONSULTATION BOOKING & CONTACT SECTION */}
      <section id="book-consultation" className="bg-[#F7F8F5] py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationBookingForm
            existingBookings={bookings}
            onCreateBooking={onCreateBooking}
            attachedEstimate={attachedEstimate}
            onClearEstimate={onClearEstimate}
            defaultServiceType={bookingServicePreset}
            defaultPropertyType={bookingPropertyPreset}
          />
        </div>
      </section>
    </div>
  );
}
