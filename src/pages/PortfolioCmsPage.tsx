import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  formatReadableDate,
  GALLERY_PRESETS,
  type BookingStatus,
  type ConsultationBooking,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/store';

interface PortfolioCmsPageProps {
  portfolio: PortfolioProject[];
  bookings: ConsultationBooking[];
  onSavePortfolio: (items: PortfolioProject[]) => void;
  onResetPortfolio: () => void;
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Solar Systems',
  'Inverter & Battery',
  'Wind & Hybrid',
  'Energy Audit',
];

const BOOKING_FILTERS: ('All' | BookingStatus)[] = [
  'All',
  'Pending',
  'Confirmed',
  'Completed',
  'Cancelled',
];

interface DraftProject {
  id: string | null;
  title: string;
  category: ProjectCategory;
  location: string;
  capacity: string;
  year: string;
  clientType: string;
  summary: string;
  outcome: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
}

const EMPTY_DRAFT: DraftProject = {
  id: null,
  title: '',
  category: 'Solar Systems',
  location: 'Ikorodu, Lagos',
  capacity: '10 kVA Hybrid',
  year: String(new Date().getFullYear()),
  clientType: 'Residential Home',
  summary: '',
  outcome: '',
  imageUrl: GALLERY_PRESETS[0].url,
  imageAlt: GALLERY_PRESETS[0].alt,
  featured: true,
};

function exportBookingsCsv(bookings: ConsultationBooking[]) {
  const headers = [
    'Reference',
    'Status',
    'Date',
    'Time',
    'Client Name',
    'Phone',
    'Email',
    'Service',
    'Property Type',
    'Area',
    'Address',
    'Estimate',
    'Notes',
  ];
  const escape = (val: string) => `"${String(val || '').replace(/"/g, '""')}"`;
  const rows = bookings.map((b) =>
    [
      b.reference,
      b.status,
      b.preferredDate,
      b.preferredTime,
      b.fullName,
      b.phone,
      b.email,
      b.serviceType,
      b.propertyType,
      b.area,
      b.streetAddress,
      b.estimateSummary || '',
      b.notes,
    ]
      .map(escape)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `beautiful-gate-solar-bookings.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function PortfolioCmsPage({
  portfolio,
  bookings,
  onSavePortfolio,
  onResetPortfolio,
  onUpdateBookingStatus,
  onDeleteBooking,
}: PortfolioCmsPageProps) {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'bookings'>('portfolio');
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState<DraftProject>(EMPTY_DRAFT);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [bookingFilter, setBookingFilter] = useState<'All' | BookingStatus>('All');
  const [feedback, setFeedback] = useState('');

  const filteredBookings = useMemo(() => {
    const list =
      bookingFilter === 'All'
        ? bookings
        : bookings.filter((b) => b.status === bookingFilter);
    return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [bookings, bookingFilter]);

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 3200);
  };

  const openCreate = () => {
    setDraft(EMPTY_DRAFT);
    setFormError('');
    setEditorOpen(true);
  };

  const openEdit = (item: PortfolioProject) => {
    setDraft({
      id: item.id,
      title: item.title,
      category: item.category,
      location: item.location,
      capacity: item.capacity,
      year: item.year,
      clientType: item.clientType,
      summary: item.summary,
      outcome: item.outcome,
      imageUrl: item.imageUrl,
      imageAlt: item.imageAlt,
      featured: item.featured,
    });
    setFormError('');
    setEditorOpen(true);
  };

  const handleSaveProject = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.summary.trim() || !draft.outcome.trim()) {
      setFormError('Title, project summary, and key outcome are required.');
      return;
    }

    const entry: PortfolioProject = {
      id: draft.id || `proj-${Date.now()}`,
      title: draft.title.trim(),
      category: draft.category,
      location: draft.location.trim() || 'Ikorodu, Lagos',
      capacity: draft.capacity.trim() || 'Custom kVA',
      year: draft.year.trim() || String(new Date().getFullYear()),
      clientType: draft.clientType.trim() || 'Client Installation',
      summary: draft.summary.trim(),
      outcome: draft.outcome.trim(),
      imageUrl: draft.imageUrl.trim() || GALLERY_PRESETS[0].url,
      imageAlt: draft.imageAlt.trim() || `${draft.title.trim()} solar installation in Lagos`,
      featured: draft.featured,
    };

    if (draft.id) {
      onSavePortfolio(portfolio.map((p) => (p.id === draft.id ? entry : p)));
      notify('Portfolio project updated and published to the Home page.');
    } else {
      onSavePortfolio([entry, ...portfolio]);
      notify('New project added and published to the Home page.');
    }

    setEditorOpen(false);
    setDraft(EMPTY_DRAFT);
    setFormError('');
  };

  const toggleFeatured = (id: string) => {
    onSavePortfolio(
      portfolio.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    );
  };

  const handleDeleteProject = (id: string) => {
    onSavePortfolio(portfolio.filter((p) => p.id !== id));
    setConfirmDeleteId(null);
    notify('Portfolio project removed.');
  };

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;

  return (
    <div className="bg-[#F7F8F5] min-h-[calc(100vh-200px)] py-10 lg:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Workspace Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DBE2DC] pb-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#8F6811]">Content Management System</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#0D3B2C] tracking-tight">
              Manage portfolio projects &amp; bookings
            </h1>
            <p className="text-sm text-[#4B5B52] max-w-2xl">
              Changes published here update the live Beautiful Gate Solar website immediately.
              Data is stored in your browser for instant offline-ready editing.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-white border border-[#DBE2DC] rounded-lg w-fit shrink-0"
            role="tablist"
            aria-label="CMS Workspace Tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'portfolio'}
              onClick={() => setActiveTab('portfolio')}
              className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'portfolio'
                  ? 'bg-[#0D3B2C] text-white'
                  : 'text-[#4B5B52] hover:text-[#0D3B2C]'
              }`}
            >
              Portfolio ({portfolio.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bookings'}
              onClick={() => setActiveTab('bookings')}
              className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'bookings'
                  ? 'bg-[#0D3B2C] text-white'
                  : 'text-[#4B5B52] hover:text-[#0D3B2C]'
              }`}
            >
              Bookings ({bookings.length}
              {pendingCount > 0 ? ` · ${pendingCount} pending` : ''})
            </button>
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className="flex items-center gap-2 bg-[#E8F1EC] border border-[#BBD2C5] text-[#0D3B2C] text-sm font-medium px-4 py-3 rounded-lg"
          >
            <Check className="w-4 h-4 text-[#1D694F] shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {/* TAB 1: PORTFOLIO MANAGER */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={openCreate}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#0D3B2C] text-white text-sm font-semibold hover:bg-[#14503C] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#E4BD57]" aria-hidden="true" />
                Add Portfolio Project
              </button>

              {confirmReset ? (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#4B5B52]">Restore default sample projects?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetPortfolio();
                      setConfirmReset(false);
                      notify('Sample portfolio restored.');
                    }}
                    className="px-3 py-1.5 rounded-md bg-[#0D3B2C] text-white font-medium cursor-pointer"
                  >
                    Yes, restore
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-md border border-[#C9D3CB] text-[#18261F] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4B5B52] hover:text-[#0D3B2C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Restore sample projects
                </button>
              )}
            </div>

            {/* Inline Project Editor Drawer */}
            {editorOpen && (
              <form
                onSubmit={handleSaveProject}
                className="bg-white border border-[#C9D3CB] rounded-xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#E6ECE7] pb-4">
                  <h2 className="text-xl font-semibold text-[#0D3B2C]">
                    {draft.id ? 'Edit portfolio project' : 'Add new portfolio project'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="p-1.5 text-[#4B5B52] hover:text-[#0D3B2C] cursor-pointer"
                    aria-label="Close project editor"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {formError && <p className="text-sm text-[#B42318] font-medium">{formError}</p>}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="cms-title" className="block text-sm font-medium text-[#18261F]">
                      Project title
                    </label>
                    <input
                      id="cms-title"
                      type="text"
                      placeholder="e.g., Igbogbo Bakery 15 kVA Solar System"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cms-cat" className="block text-sm font-medium text-[#18261F]">
                      Category
                    </label>
                    <select
                      id="cms-cat"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft({ ...draft, category: e.target.value as ProjectCategory })
                      }
                      className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cms-location" className="block text-sm font-medium text-[#18261F]">
                      Location
                    </label>
                    <input
                      id="cms-location"
                      type="text"
                      value={draft.location}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cms-capacity" className="block text-sm font-medium text-[#18261F]">
                      System capacity
                    </label>
                    <input
                      id="cms-capacity"
                      type="text"
                      placeholder="e.g., 10 kVA / 20.4 kWh"
                      value={draft.capacity}
                      onChange={(e) => setDraft({ ...draft, capacity: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cms-year" className="block text-sm font-medium text-[#18261F]">
                      Year completed
                    </label>
                    <input
                      id="cms-year"
                      type="text"
                      value={draft.year}
                      onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="cms-summary" className="block text-sm font-medium text-[#18261F]">
                      Installation summary
                    </label>
                    <textarea
                      id="cms-summary"
                      rows={3}
                      placeholder="Describe panels, inverter, battery bank, and appliances powered."
                      value={draft.summary}
                      onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                      className="w-full p-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label htmlFor="cms-outcome" className="block text-sm font-medium text-[#18261F]">
                        Measured outcome
                      </label>
                      <input
                        id="cms-outcome"
                        type="text"
                        placeholder="e.g., Cut diesel bills by 80%"
                        value={draft.outcome}
                        onChange={(e) => setDraft({ ...draft, outcome: e.target.value })}
                        className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cms-client" className="block text-sm font-medium text-[#18261F]">
                        Client type
                      </label>
                      <input
                        id="cms-client"
                        type="text"
                        placeholder="e.g., Residential Home, Clinic, Office"
                        value={draft.clientType}
                        onChange={(e) => setDraft({ ...draft, clientType: e.target.value })}
                        className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Image Picker & Custom URL */}
                <div className="space-y-3 pt-2 border-t border-[#E6ECE7]">
                  <p className="text-sm font-medium text-[#18261F]">Choose project photograph</p>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {GALLERY_PRESETS.map((preset) => {
                      const active = draft.imageUrl === preset.url;
                      return (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, imageUrl: preset.url, imageAlt: preset.alt })
                          }
                          className={`rounded-md overflow-hidden border-2 aspect-[4/3] cursor-pointer transition-all ${
                            active ? 'border-[#C99726]' : 'border-transparent hover:border-[#C9D3CB]'
                          }`}
                          title={preset.label}
                        >
                          <img
                            src={preset.url}
                            alt={preset.alt}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <label htmlFor="cms-img-url" className="block text-xs font-medium text-[#4B5B52]">
                        Image URL (preset or custom link)
                      </label>
                      <input
                        id="cms-img-url"
                        type="text"
                        value={draft.imageUrl}
                        onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                        className="w-full h-10 px-3 rounded-md border border-[#C9D3CB] bg-white text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cms-img-alt" className="block text-xs font-medium text-[#4B5B52]">
                        SEO Alt text (descriptive caption)
                      </label>
                      <input
                        id="cms-img-alt"
                        type="text"
                        value={draft.imageAlt}
                        onChange={(e) => setDraft({ ...draft, imageAlt: e.target.value })}
                        className="w-full h-10 px-3 rounded-md border border-[#C9D3CB] bg-white text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E6ECE7]">
                  <label className="inline-flex items-center gap-2 text-sm text-[#18261F] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draft.featured}
                      onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                      className="w-4 h-4 accent-[#0D3B2C]"
                    />
                    Feature near the top of the Home page
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setEditorOpen(false)}
                      className="px-4 py-2.5 rounded-md border border-[#C9D3CB] text-sm font-medium text-[#18261F] hover:bg-[#F4F7F5] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-md bg-[#0D3B2C] text-white text-sm font-semibold hover:bg-[#14503C] cursor-pointer"
                    >
                      {draft.id ? 'Save Changes' : 'Publish Project'}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Portfolio List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolio.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#DBE2DC] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      containerClassName="aspect-[4/3] overflow-hidden bg-[#E8F1EC]"
                    />
                    <div className="p-5 space-y-2">
                      <p className="text-xs text-[#4B5B52]">
                        {item.category} · {item.capacity} · {item.year}
                        {item.featured ? ' · Featured' : ''}
                      </p>
                      <h3 className="text-base font-semibold text-[#0D3B2C]">{item.title}</h3>
                      <p className="text-xs text-[#4B5B52]">{item.location}</p>
                      <p className="text-xs font-medium text-[#8F6811]">{item.outcome}</p>
                    </div>
                  </div>

                  <div className="px-5 py-3 border-t border-[#EBF0EC] flex items-center justify-between gap-2 bg-[#FAFBF9]">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(item.id)}
                      className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                        item.featured ? 'text-[#8F6811]' : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                      }`}
                    >
                      <Star
                        className="w-3.5 h-3.5"
                        fill={item.featured ? '#C99726' : 'none'}
                        aria-hidden="true"
                      />
                      <span>{item.featured ? 'Featured' : 'Feature'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {confirmDeleteId === item.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(item.id)}
                            className="text-xs font-semibold text-[#B42318] cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-xs text-[#4B5B52] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#0D3B2C] hover:bg-[#E8F1EC] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#B42318] hover:bg-[#FEF3F2] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CONSULTATION BOOKINGS INBOX */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DBE2DC] rounded-lg w-fit">
                {BOOKING_FILTERS.map((st) => {
                  const active = bookingFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBookingFilter(st)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0D3B2C] text-white'
                          : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={bookings.length === 0}
                onClick={() => exportBookingsCsv(bookings)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#C9D3CB] bg-white text-xs font-semibold text-[#0D3B2C] hover:bg-[#F4F7F5] disabled:opacity-50 cursor-pointer w-fit"
              >
                <Download className="w-3.5 h-3.5 text-[#B0821A]" aria-hidden="true" />
                Export CSV
              </button>
            </div>

            {filteredBookings.length === 0 ? (
              <div className="bg-white border border-dashed border-[#C9D3CB] rounded-xl p-10 text-center text-sm text-[#4B5B52]">
                No consultation bookings found under “{bookingFilter}”.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="bg-white border border-[#DBE2DC] rounded-xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-[#4B5B52] tabular-nums">
                          {booking.reference} · {booking.status} · {booking.propertyType}
                        </p>
                        <h3 className="text-lg font-semibold text-[#0D3B2C]">
                          {booking.fullName} — {booking.serviceType}
                        </h3>
                        <p className="text-sm font-medium text-[#8F6811] tabular-nums">
                          {formatReadableDate(booking.preferredDate)} at {booking.preferredTime}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <select
                          aria-label={`Update status for ${booking.fullName}`}
                          value={booking.status}
                          onChange={(e) => {
                            onUpdateBookingStatus(booking.id, e.target.value as BookingStatus);
                            notify(`Booking ${booking.reference} marked as ${e.target.value}.`);
                          }}
                          className="h-9 px-2.5 rounded-md border border-[#C9D3CB] bg-white text-xs font-medium text-[#0D3B2C]"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteBooking(booking.id);
                            notify(`Booking ${booking.reference} removed.`);
                          }}
                          className="inline-flex items-center gap-1 h-9 px-3 rounded-md text-xs font-medium text-[#B42318] hover:bg-[#FEF3F2] cursor-pointer"
                          aria-label={`Delete booking ${booking.reference}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[#EBF0EC] text-xs text-[#4B5B52]">
                      <div>
                        <span className="block font-medium text-[#18261F]">Contact</span>
                        <span className="tabular-nums">{booking.phone}</span> · {booking.email}
                      </div>
                      <div>
                        <span className="block font-medium text-[#18261F]">Site Address</span>
                        {booking.streetAddress}, {booking.area}, Ikorodu
                      </div>
                      <div>
                        <span className="block font-medium text-[#18261F]">Notes</span>
                        {booking.notes || 'None provided'}
                      </div>
                    </div>

                    {booking.estimateSummary && (
                      <p className="text-xs font-mono text-[#0D3B2C] bg-[#FDFAF1] border border-[#E7D4A1] rounded-md px-3 py-2 tabular-nums">
                        Attached Calculator Estimate: {booking.estimateSummary}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
