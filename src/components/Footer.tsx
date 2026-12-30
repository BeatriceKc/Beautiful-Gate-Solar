import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO, type PageId } from '../data/store';

interface FooterProps {
  onNavigate: (page: PageId, scrollToBooking?: boolean) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#08261C] text-white border-t border-[#14503C]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-[#D4E2DA] max-w-sm">
              Engineered solar panels, pure sine-wave inverters, lithium battery storage, and wind
              hybrid power solutions built for dependable daily living across Ikorodu and Lagos
              State.
            </p>
            <div className="pt-2 space-y-2.5 text-sm text-[#E6EFEA]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E4BD57] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E4BD57] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-[#E4BD57] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E4BD57] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-[#E4BD57] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-[#E4BD57] tracking-normal">Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#D4E2DA]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services &amp; Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us &amp; Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', true)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Book Site Inspection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio CMS
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#E4BD57] tracking-normal">Energy Solutions</h3>
            <ul className="space-y-2.5 text-sm text-[#D4E2DA]">
              <li>Residential &amp; Commercial Solar Systems</li>
              <li>Hybrid &amp; Pure Sine-Wave Inverters</li>
              <li>LiFePO4 Lithium Battery Banks</li>
              <li>Small-Scale Wind &amp; Hybrid Power</li>
              <li>Energy Auditing &amp; Scheduled Maintenance</li>
            </ul>
            <p className="pt-2 text-xs text-[#AFC3B8]">
              {COMPANY_INFO.hoursWeekday} · {COMPANY_INFO.hoursSaturday}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1A4B3A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AFC3B8]">
          <p>© {year} Beautiful Gate Solar. All rights reserved.</p>
          <p>Serving homes, offices, and businesses across Ikorodu &amp; Lagos State, Nigeria.</p>
        </div>
      </div>
    </footer>
  );
}
