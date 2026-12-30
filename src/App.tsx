/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioCmsPage } from './pages/PortfolioCmsPage';
import {
  DEFAULT_PORTFOLIO,
  loadBookings,
  loadPortfolio,
  saveBookings,
  savePortfolio,
  type BookingStatus,
  type CalculatorEstimate,
  type ConsultationBooking,
  type PageId,
  type PortfolioProject,
} from './data/store';

const SEO_MAP: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Beautiful Gate Solar – Solar, Inverter & Wind Power in Lagos',
    description:
      'Reliable solar panel, inverter, lithium battery, and wind power installations for homes, offices, and businesses in Ikorodu, Lagos State. Book a site inspection.',
  },
  services: {
    title: 'Solar Services & Pricing – Beautiful Gate Solar Ikorodu',
    description:
      'Explore transparent pricing for solar installations, inverter systems, lithium battery banks, wind hybrid power, maintenance, and energy audits in Lagos State.',
  },
  about: {
    title: 'About Us – Beautiful Gate Solar | Ikorodu, Lagos State',
    description:
      'Meet the engineers behind Beautiful Gate Solar at 24 Muyideen Agbako, Eleshin, Ikorodu. Learn our story and commitment to clean, dependable energy in Nigeria.',
  },
  cms: {
    title: 'Portfolio CMS & Bookings – Beautiful Gate Solar',
    description:
      'Manage completed solar installation portfolio entries and review site inspection consultation bookings for Beautiful Gate Solar.',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>(() => loadPortfolio());
  const [bookings, setBookings] = useState<ConsultationBooking[]>(() => loadBookings());
  const [attachedEstimate, setAttachedEstimate] = useState<CalculatorEstimate | null>(null);

  // Sync dynamic page title and SEO meta tags on route change
  useEffect(() => {
    const seo = SEO_MAP[activePage];
    document.title = seo.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [activePage]);

  const handleNavigate = (page: PageId, scrollToBooking = false) => {
    setActivePage(page);
    if (scrollToBooking) {
      window.setTimeout(() => {
        const target = document.getElementById('book-consultation');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSavePortfolio = (items: PortfolioProject[]) => {
    setPortfolio(items);
    savePortfolio(items);
  };

  const handleResetPortfolio = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    savePortfolio(DEFAULT_PORTFOLIO);
  };

  const handleCreateBooking = (booking: ConsultationBooking) => {
    const updated = [booking, ...bookings];
    setBookings(updated);
    saveBookings(updated);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    saveBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    saveBookings(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18261F]">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            portfolio={portfolio}
            bookings={bookings}
            onCreateBooking={handleCreateBooking}
            onNavigate={handleNavigate}
            attachedEstimate={attachedEstimate}
            onApplyEstimate={setAttachedEstimate}
            onClearEstimate={() => setAttachedEstimate(null)}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage bookings={bookings} onCreateBooking={handleCreateBooking} />
        )}

        {activePage === 'about' && (
          <AboutPage bookings={bookings} onCreateBooking={handleCreateBooking} />
        )}

        {activePage === 'cms' && (
          <PortfolioCmsPage
            portfolio={portfolio}
            bookings={bookings}
            onSavePortfolio={handleSavePortfolio}
            onResetPortfolio={handleResetPortfolio}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onDeleteBooking={handleDeleteBooking}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
