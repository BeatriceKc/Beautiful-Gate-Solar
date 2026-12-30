import { Mail, MapPin, Phone, ShieldCheck, Sun, Wind } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ConsultationBookingForm } from '../components/ConsultationBookingForm';
import {
  COMPANY_INFO,
  GENERATED_IMAGES,
  TEAM_MEMBERS,
  type ConsultationBooking,
} from '../data/store';

interface AboutPageProps {
  bookings: ConsultationBooking[];
  onCreateBooking: (booking: ConsultationBooking) => void;
}

const MILESTONES = [
  {
    year: '2019',
    title: 'Founded in Ikorodu',
    text: 'Started from a small engineering workshop serving families in Eleshin and Igbogbo with reliable pure sine-wave inverter retrofits.',
  },
  {
    year: '2021',
    title: 'Transition to LiFePO4 Lithium & Tier-1 Solar',
    text: 'Adopted long-cycle lithium storage and monocrystalline arrays designed specifically for Lagos heat and heavy evening loads.',
  },
  {
    year: '2023',
    title: 'Commercial Audits & Small-Scale Wind Hybrid',
    text: 'Expanded into thermal energy auditing for clinics, schools, and workshops plus wind-hybrid systems for breeze-rich lagoon sites.',
  },
  {
    year: '2026',
    title: '180+ Clean Energy Systems Commissioned',
    text: 'Operating from 24 Muyideen Agbako, Eleshin, Ikorodu with rapid local dispatch, preventive care plans, and online inspection booking.',
  },
];

export function AboutPage({ bookings, onCreateBooking }: AboutPageProps) {
  return (
    <div className="w-full">
      {/* Intro Split */}
      <section className="bg-white border-b border-[#E6ECE7] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium text-[#8F6811]">About Beautiful Gate Solar</p>
              <h1 className="font-display font-semibold text-[#0D3B2C] tracking-tight leading-[1.1] text-[clamp(2rem,3.6vw,3.1rem)]">
                Practical renewable engineering rooted in Ikorodu, Lagos State
              </h1>
              <p className="text-base leading-relaxed text-[#4B5B52]">
                We started Beautiful Gate Solar because too many homeowners and business owners in
                Lagos were sold undersized inverters, mismatched cables, and short-lived batteries
                without proper load calculations.
              </p>
              <p className="text-sm leading-relaxed text-[#4B5B52]">
                Every system we build begins with honest numbers, verified Tier-1 hardware, neat
                conduit workmanship, and accountable post-installation care right here from our base
                at {COMPANY_INFO.address}.
              </p>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={GENERATED_IMAGES.commercialAuditTeam}
                alt="Two Nigerian renewable energy engineers from Beautiful Gate Solar inspecting a rooftop solar installation in Lagos"
                loading="eager"
                containerClassName="relative overflow-hidden rounded-xl bg-[#E8F1EC] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="bg-[#F7F8F5] py-14 lg:py-16 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Our History</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D3B2C] tracking-tight">
              Steady growth built on referrals and reliable performance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((step) => (
              <article
                key={step.year}
                className="bg-white border border-[#DBE2DC] rounded-xl p-6 space-y-2.5"
              >
                <p className="font-mono text-lg font-semibold text-[#B0821A] tabular-nums">
                  {step.year}
                </p>
                <h3 className="text-base font-semibold text-[#0D3B2C]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#4B5B52]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Commitment */}
      <section className="bg-[#0D3B2C] text-white py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#E4BD57]">Our Commitment</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Cleaner air, quieter streets, and lower long-term energy costs
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D4E2DA]">
              Every kilowatt of solar and wind power we commission directly reduces diesel and
              petrol combustion, toxic fumes, and noise pollution in residential estates and local
              markets across Lagos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-t border-[#225E49] pt-5 space-y-2">
              <Sun className="w-5 h-5 text-[#E4BD57]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Zero-Compromise Sizing</h3>
              <p className="text-sm leading-relaxed text-[#D4E2DA]">
                We audit real appliance draw before recommending panels or battery banks so systems
                perform dependably even across rainy weeks.
              </p>
            </div>
            <div className="border-t border-[#225E49] pt-5 space-y-2">
              <Wind className="w-5 h-5 text-[#E4BD57]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Dual Renewable Readiness</h3>
              <p className="text-sm leading-relaxed text-[#D4E2DA]">
                Combining high-efficiency solar arrays with small-scale wind integration unlocks
                dependable generation day and night where wind profiles support it.
              </p>
            </div>
            <div className="border-t border-[#225E49] pt-5 space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#E4BD57]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Local Accountability</h3>
              <p className="text-sm leading-relaxed text-[#D4E2DA]">
                Our engineers live and work in Ikorodu. You always know where to find us, who to
                call, and when our team will arrive for maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Bios */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E6ECE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Leadership &amp; Engineers</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
              Meet the team behind every installation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="bg-[#F7F8F5] border border-[#DBE2DC] rounded-xl p-6 sm:p-7 flex items-start gap-5"
              >
                <div
                  className="w-14 h-14 rounded-lg bg-[#0D3B2C] text-[#E4BD57] font-display font-semibold text-lg flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-[#0D3B2C]">{member.name}</h3>
                  <p className="text-xs font-medium text-[#8F6811]">
                    {member.role} · {member.credentials}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4B5B52] pt-1">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Office Card */}
          <div className="border border-[#DBE2DC] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#8F6811]">Visit Our Office</p>
              <h3 className="text-xl font-semibold text-[#0D3B2C]">{COMPANY_INFO.name}</h3>
              <p className="flex items-start gap-2 text-sm text-[#4B5B52]">
                <MapPin className="w-4 h-4 text-[#B0821A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0D3B2C] text-white text-sm font-medium hover:bg-[#14503C] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E4BD57]" aria-hidden="true" />
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#DBE2DC] text-[#0D3B2C] text-sm font-medium hover:bg-[#F4F7F5] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B0821A]" aria-hidden="true" />
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Booking Section */}
      <section className="bg-[#F7F8F5] py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationBookingForm
            existingBookings={bookings}
            onCreateBooking={onCreateBooking}
            compact
          />
        </div>
      </section>
    </div>
  );
}
