import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ConsultationBookingForm } from '../components/ConsultationBookingForm';
import {
  GENERATED_IMAGES,
  SERVICE_PACKAGES,
  type ConsultationBooking,
  type ConsultationServiceType,
  type PropertyType,
} from '../data/store';

interface ServicesPageProps {
  bookings: ConsultationBooking[];
  onCreateBooking: (booking: ConsultationBooking) => void;
}

type PricingTier = 'residential' | 'commercial' | 'maintenance';

const TIER_TABS: { id: PricingTier; label: string }[] = [
  { id: 'residential', label: 'Residential Homes' },
  { id: 'commercial', label: 'Offices & Businesses' },
  { id: 'maintenance', label: 'Audits & Maintenance' },
];

const CORE_CAPABILITIES = [
  {
    number: '01',
    title: 'Solar Panel Systems',
    body: 'Tier-1 half-cut monocrystalline solar panels engineered for high ambient Lagos temperatures, flush-mounted on aluminium rails with zero roof leakage.',
  },
  {
    number: '02',
    title: 'Inverter Systems',
    body: 'Pure sine-wave and dual-MPPT hybrid inverters that protect sensitive electronics, air conditioners, medical devices, and office servers during switchover.',
  },
  {
    number: '03',
    title: 'Battery Solutions',
    body: 'Long-cycle LiFePO4 lithium wall packs and deep-cycle tubular banks sized cleanly for silent overnight autonomy without deep-discharge wear.',
  },
  {
    number: '04',
    title: 'Wind & Hybrid Power',
    body: 'Breeze-assisted wind turbine integration paired with solar arrays for coastal Ikorodu, lagoon corridors, agricultural hubs, and 24-hour commercial facilities.',
  },
  {
    number: '05',
    title: 'Professional Installation',
    body: 'Surge arrestors, dedicated DC/AC breakers, copper earthing grids, and neat concealed trunking performed by certified field engineers.',
  },
  {
    number: '06',
    title: 'Maintenance & Energy Auditing',
    body: 'Thermal connector checks, panel cleaning after dusty Harmattan months, cell balancing, and full appliance load profiling before upgrades.',
  },
];

export function ServicesPage({ bookings, onCreateBooking }: ServicesPageProps) {
  const [activeTier, setActiveTier] = useState<PricingTier>('residential');
  const [selectedService, setSelectedService] = useState<ConsultationServiceType>(
    'Solar Installation Site Inspection'
  );
  const [selectedProperty, setSelectedProperty] = useState<PropertyType>('Home / Residential');

  const packages = SERVICE_PACKAGES.filter((p) => p.tier === activeTier);

  const choosePackage = (service: ConsultationServiceType, property: PropertyType) => {
    setSelectedService(service);
    setSelectedProperty(property);
    const el = document.getElementById('services-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      {/* Page Intro */}
      <section className="bg-white border-b border-[#E6ECE7] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium text-[#8F6811]">
                Services &amp; Transparent Pricing
              </p>
              <h1 className="font-display font-semibold text-[#0D3B2C] tracking-tight leading-[1.1] text-[clamp(2rem,3.6vw,3.1rem)]">
                Solar, inverter, battery, wind, and energy audit services for every scale
              </h1>
              <p className="text-base text-[#4B5B52] leading-relaxed max-w-[58ch]">
                Whether you are powering a family home in Eleshin, a clinic in Agricola, or a
                commercial complex across Lagos State, every installation starts with accurate
                sizing and clear upfront pricing.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={GENERATED_IMAGES.inverterBatteryRoom}
                alt="Professionally installed hybrid inverter and lithium battery wall by Beautiful Gate Solar"
                loading="eager"
                containerClassName="relative overflow-hidden rounded-xl bg-[#E8F1EC] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="bg-[#F7F8F5] py-14 lg:py-16 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Full-Scope Engineering</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tracking-tight">
              Six disciplines delivered by one accountable team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((cap) => (
              <article
                key={cap.number}
                className="bg-white border border-[#DBE2DC] rounded-xl p-6 space-y-2.5"
              >
                <p className="font-mono text-xs font-semibold text-[#8F6811]">{cap.number}.</p>
                <h3 className="text-lg font-semibold text-[#0D3B2C]">{cap.title}</h3>
                <p className="text-sm leading-relaxed text-[#4B5B52]">{cap.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#8F6811]">Clear Pricing Tables</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
                Compare installation, maintenance, and audit packages
              </h2>
              <p className="text-sm text-[#4B5B52]">
                All prices are planning benchmarks in Nigerian Naira and include professional
                installation within Ikorodu. Final quotes are confirmed after your site audit.
              </p>
            </div>

            {/* Interactive Tier Tabs */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F7F5] rounded-lg w-fit"
              role="tablist"
              aria-label="Service pricing category"
            >
              {TIER_TABS.map((tab) => {
                const active = activeTier === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTier(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0D3B2C] shadow-xs'
                        : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 border ${
                  pkg.highlighted
                    ? 'bg-[#0D3B2C] text-white border-[#0D3B2C]'
                    : 'bg-white text-[#18261F] border-[#DBE2DC]'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <p
                      className={`text-xs font-medium ${
                        pkg.highlighted ? 'text-[#E4BD57]' : 'text-[#8F6811]'
                      }`}
                    >
                      {pkg.capacity} · {pkg.idealFor}
                    </p>
                    <h3
                      className={`text-2xl font-semibold ${
                        pkg.highlighted ? 'text-white' : 'text-[#0D3B2C]'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        pkg.highlighted ? 'text-[#D4E2DA]' : 'text-[#4B5B52]'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div
                    className={`py-4 border-y ${
                      pkg.highlighted ? 'border-[#1E5643]' : 'border-[#E6ECE7]'
                    }`}
                  >
                    <p
                      className={`font-mono text-3xl font-semibold tabular-nums ${
                        pkg.highlighted ? 'text-white' : 'text-[#0D3B2C]'
                      }`}
                    >
                      {pkg.priceLabel}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        pkg.highlighted ? 'text-[#CBE0D4]' : 'text-[#4B5B52]'
                      }`}
                    >
                      {pkg.priceNote}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.highlighted ? 'text-[#E4BD57]' : 'text-[#1D694F]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={pkg.highlighted ? 'text-[#E9F2EC]' : 'text-[#18261F]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => choosePackage(pkg.bookingService, pkg.bookingProperty)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                    pkg.highlighted
                      ? 'bg-[#E4BD57] text-[#08261C] hover:bg-[#ECC96C]'
                      : 'bg-[#0D3B2C] text-white hover:bg-[#14503C]'
                  }`}
                >
                  <span>Book Consultation for {pkg.name}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* Detailed Summary Comparison Table */}
          <div className="pt-4">
            <h3 className="text-lg font-semibold text-[#0D3B2C] mb-4">
              Quick technical comparison
            </h3>
            <div className="overflow-x-auto border border-[#DBE2DC] rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F4F7F5] border-b border-[#DBE2DC] text-[#0D3B2C]">
                    <th className="py-3.5 px-4 font-semibold">Package</th>
                    <th className="py-3.5 px-4 font-semibold">Capacity</th>
                    <th className="py-3.5 px-4 font-semibold">Recommended For</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Indicative Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECE7]">
                  {packages.map((pkg) => (
                    <tr key={`row-${pkg.id}`} className="bg-white">
                      <td className="py-3.5 px-4 font-medium text-[#0D3B2C]">{pkg.name}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#4B5B52] tabular-nums">
                        {pkg.capacity}
                      </td>
                      <td className="py-3.5 px-4 text-[#4B5B52]">{pkg.idealFor}</td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#0D3B2C] text-right tabular-nums">
                        {pkg.priceLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Consultation Booking */}
      <section id="services-booking" className="bg-[#F7F8F5] py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationBookingForm
            existingBookings={bookings}
            onCreateBooking={onCreateBooking}
            defaultServiceType={selectedService}
            defaultPropertyType={selectedProperty}
          />
        </div>
      </section>
    </div>
  );
}
