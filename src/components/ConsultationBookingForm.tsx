import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  formatNaira,
  formatReadableDate,
  generateBookingReference,
  getFutureIso,
  getTodayIso,
  IKORODU_AREAS,
  TIME_SLOTS,
  type CalculatorEstimate,
  type ConsultationBooking,
  type ConsultationServiceType,
  type PropertyType,
} from '../data/store';

interface ConsultationBookingFormProps {
  existingBookings: ConsultationBooking[];
  onCreateBooking: (booking: ConsultationBooking) => void;
  attachedEstimate?: CalculatorEstimate | null;
  onClearEstimate?: () => void;
  defaultServiceType?: ConsultationServiceType;
  defaultPropertyType?: PropertyType;
  compact?: boolean;
}

const SERVICE_OPTIONS: ConsultationServiceType[] = [
  'Solar Installation Site Inspection',
  'Energy Audit',
  'Inverter & Battery Upgrade',
  'Wind & Hybrid Assessment',
  'Maintenance & Repair',
];

const PROPERTY_TYPES: PropertyType[] = [
  'Home / Residential',
  'Office / Commercial',
  'Business / Industrial',
];

function downloadIcsReminder(booking: ConsultationBooking) {
  const [y, m, d] = booking.preferredDate.split('-');
  const hourMap: Record<string, string> = {
    '09:00 AM': '090000',
    '10:30 AM': '103000',
    '12:00 PM': '120000',
    '02:00 PM': '140000',
    '04:00 PM': '160000',
  };
  const endHourMap: Record<string, string> = {
    '09:00 AM': '100000',
    '10:30 AM': '113000',
    '12:00 PM': '130000',
    '02:00 PM': '150000',
    '04:00 PM': '170000',
  };
  const start = `${y}${m}${d}T${hourMap[booking.preferredTime] || '100000'}`;
  const end = `${y}${m}${d}T${endHourMap[booking.preferredTime] || '110000'}`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Beautiful Gate Solar//Consultation Booking//EN',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@beautifulgatesolar.ng`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Beautiful Gate Solar – ${booking.serviceType}`,
    `LOCATION:${booking.streetAddress}, ${booking.area}, Ikorodu, Lagos State`,
    `DESCRIPTION:Ref: ${booking.reference}\\nContact: ${COMPANY_INFO.phoneDisplay}\\nService: ${booking.serviceType}\\nProperty: ${booking.propertyType}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${booking.reference}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ConsultationBookingForm({
  existingBookings,
  onCreateBooking,
  attachedEstimate,
  onClearEstimate,
  defaultServiceType = 'Solar Installation Site Inspection',
  defaultPropertyType = 'Home / Residential',
  compact = false,
}: ConsultationBookingFormProps) {
  const minDate = useMemo(() => getTodayIso(), []);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<ConsultationServiceType>(defaultServiceType);
  const [propertyType, setPropertyType] = useState<PropertyType>(defaultPropertyType);
  const [area, setArea] = useState('Eleshin');
  const [streetAddress, setStreetAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(getFutureIso(1));
  const [preferredTime, setPreferredTime] = useState('10:30 AM');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<ConsultationBooking | null>(null);

  useEffect(() => {
    setServiceType(defaultServiceType);
  }, [defaultServiceType]);

  useEffect(() => {
    setPropertyType(defaultPropertyType);
  }, [defaultPropertyType]);

  useEffect(() => {
    if (attachedEstimate) {
      setPropertyType(attachedEstimate.propertyType);
    }
  }, [attachedEstimate]);

  const bookedSlotsForDate = useMemo(() => {
    const taken = new Set<string>();
    existingBookings.forEach((b) => {
      if (b.preferredDate === preferredDate && b.status !== 'Cancelled') {
        taken.add(b.preferredTime);
      }
    });
    return taken;
  }, [existingBookings, preferredDate]);

  useEffect(() => {
    if (bookedSlotsForDate.has(preferredTime)) {
      const nextAvailable = TIME_SLOTS.find((slot) => !bookedSlotsForDate.has(slot));
      if (nextAvailable) {
        setPreferredTime(nextAvailable);
      }
    }
  }, [bookedSlotsForDate, preferredTime]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!/^(\+?\d{10,15})$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid phone number (e.g., 0706 071 1738 or +2347060711738).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (streetAddress.trim().length < 5) {
      nextErrors.streetAddress = 'Please enter the street address for the inspection.';
    }
    if (!preferredDate || preferredDate < minDate) {
      nextErrors.preferredDate = 'Please select today or a future date.';
    }
    if (!preferredTime || bookedSlotsForDate.has(preferredTime)) {
      nextErrors.preferredTime = 'Please select an available time slot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const estimateSummary = attachedEstimate
      ? `${attachedEstimate.systemSizeKw} kW Solar · ${attachedEstimate.inverterKva} kVA Inverter · ${attachedEstimate.batteryKwh} kWh Battery · Est. ${formatNaira(attachedEstimate.estimatedSystemCost)}`
      : undefined;

    const newBooking: ConsultationBooking = {
      id: `bk-${Date.now()}`,
      reference: generateBookingReference(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceType,
      propertyType,
      area,
      streetAddress: streetAddress.trim(),
      preferredDate,
      preferredTime,
      notes: notes.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
      estimateSummary,
    };

    onCreateBooking(newBooking);
    setConfirmedBooking(newBooking);
    setErrors({});
  };

  const resetForm = () => {
    setConfirmedBooking(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setStreetAddress('');
    setNotes('');
    setPreferredDate(getFutureIso(1));
    setErrors({});
  };

  const availableSlotCount = TIME_SLOTS.filter((slot) => !bookedSlotsForDate.has(slot)).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Contact Info Column */}
      <div className="lg:col-span-4 space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#8F6811]">Book a Site Visit</p>
          <h2 className="text-3xl font-semibold text-[#0D3B2C] tracking-tight leading-tight">
            Schedule your solar inspection or energy audit
          </h2>
          <p className="text-sm leading-relaxed text-[#4B5B52]">
            Select your preferred date and time. Our engineers visit homes, offices, and businesses
            across Ikorodu and greater Lagos State for accurate load sizing and transparent quotes.
          </p>
        </div>

        <div className="space-y-4 pt-5 border-t border-[#DBE2DC] text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#B0821A] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#18261F]">Office &amp; Dispatch Base</p>
              <p className="text-[#4B5B52] mt-0.5 leading-relaxed">{COMPANY_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#B0821A] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#18261F]">Direct Phone Line</p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-[#0D3B2C] font-medium hover:text-[#B0821A] transition-colors tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#B0821A] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#18261F]">Email</p>
              <a
                href={COMPANY_INFO.emailHref}
                className="text-[#0D3B2C] hover:text-[#B0821A] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#B0821A] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#18261F]">Inspection Hours</p>
              <p className="text-[#4B5B52] mt-0.5">{COMPANY_INFO.hoursWeekday}</p>
              <p className="text-[#4B5B52]">{COMPANY_INFO.hoursSaturday}</p>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="bg-[#F4F7F5] border border-[#DBE2DC] rounded-lg p-5 space-y-2">
            <p className="text-sm font-semibold text-[#0D3B2C]">What happens during your visit</p>
            <ul className="space-y-1.5 text-xs text-[#4B5B52] leading-relaxed">
              <li>01. Roof orientation, structural check &amp; shading review</li>
              <li>02. Complete appliance &amp; distribution board load audit</li>
              <li>03. Written quote with itemized panel, inverter &amp; battery specs</li>
            </ul>
          </div>
        )}
      </div>

      {/* Booking Form / Confirmation Card */}
      <div className="lg:col-span-8 bg-white border border-[#DBE2DC] rounded-xl p-6 sm:p-8">
        {confirmedBooking ? (
          <div className="space-y-6 py-2">
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-7 h-7 text-[#1D694F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#1D694F]">Consultation Request Confirmed</p>
                <h3 className="text-2xl font-semibold text-[#0D3B2C] mt-1">
                  We have reserved your preferred inspection window
                </h3>
                <p className="text-sm text-[#4B5B52] mt-1.5">
                  Reference{' '}
                  <span className="font-mono font-semibold text-[#0D3B2C]">
                    {confirmedBooking.reference}
                  </span>
                  . Our team in Eleshin, Ikorodu will call{' '}
                  <span className="tabular-nums font-medium text-[#18261F]">
                    {confirmedBooking.phone}
                  </span>{' '}
                  shortly to confirm arrival details.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-y border-[#E6ECE7] py-5 text-sm">
              <div>
                <dt className="text-xs text-[#4B5B52]">Service requested</dt>
                <dd className="font-medium text-[#18261F] mt-0.5">{confirmedBooking.serviceType}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4B5B52]">Property type</dt>
                <dd className="font-medium text-[#18261F] mt-0.5">{confirmedBooking.propertyType}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4B5B52]">Preferred date &amp; time</dt>
                <dd className="font-medium text-[#0D3B2C] mt-0.5 tabular-nums">
                  {formatReadableDate(confirmedBooking.preferredDate)} · {confirmedBooking.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4B5B52]">Inspection address</dt>
                <dd className="font-medium text-[#18261F] mt-0.5">
                  {confirmedBooking.streetAddress}, {confirmedBooking.area}, Ikorodu
                </dd>
              </div>
              {confirmedBooking.estimateSummary && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#4B5B52]">Attached solar estimate</dt>
                  <dd className="font-mono text-xs font-medium text-[#0D3B2C] mt-0.5">
                    {confirmedBooking.estimateSummary}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => downloadIcsReminder(confirmedBooking)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0D3B2C] text-white text-sm font-medium hover:bg-[#14503C] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#E4BD57]" aria-hidden="true" />
                Save Calendar Invite (.ics)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#DBE2DC] text-[#18261F] text-sm font-medium hover:bg-[#F4F7F5] transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print Summary
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="text-sm font-medium text-[#8F6811] hover:text-[#0D3B2C] transition-colors px-2 py-2 cursor-pointer"
              >
                Book another appointment
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {attachedEstimate && (
              <div className="flex items-start justify-between gap-4 bg-[#FDFAF1] border border-[#E7D4A1] rounded-lg p-4">
                <div className="text-sm">
                  <p className="font-semibold text-[#0D3B2C]">
                    Solar savings estimate attached to this booking
                  </p>
                  <p className="font-mono text-xs text-[#4B5B52] mt-1 tabular-nums">
                    {attachedEstimate.systemSizeKw} kW panels · {attachedEstimate.inverterKva} kVA
                    inverter · {attachedEstimate.batteryKwh} kWh battery · Est.{' '}
                    {formatNaira(attachedEstimate.estimatedSystemCost)}
                  </p>
                </div>
                {onClearEstimate && (
                  <button
                    type="button"
                    onClick={onClearEstimate}
                    className="p-1 text-[#4B5B52] hover:text-[#0D3B2C] cursor-pointer"
                    aria-label="Remove attached solar estimate"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Service & Property Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="bk-service" className="block text-sm font-medium text-[#18261F]">
                  Service required
                </label>
                <select
                  id="bk-service"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as ConsultationServiceType)}
                  className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm text-[#18261F]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="bk-property" className="block text-sm font-medium text-[#18261F]">
                  Property type
                </label>
                <select
                  id="bk-property"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                  className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm text-[#18261F]"
                >
                  {PROPERTY_TYPES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Date & Time Picker */}
            <div className="space-y-4 pt-2 border-t border-[#EBF0EC]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-5 space-y-1.5">
                  <label htmlFor="bk-date" className="flex items-center gap-1.5 text-sm font-medium text-[#18261F]">
                    <Calendar className="w-4 h-4 text-[#B0821A]" aria-hidden="true" />
                    <span>Preferred date</span>
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm text-[#18261F] tabular-nums"
                  />
                  {preferredDate && (
                    <p className="text-xs text-[#4B5B52]">
                      {formatReadableDate(preferredDate)} · {availableSlotCount} slots open
                    </p>
                  )}
                  {errors.preferredDate && (
                    <p className="text-xs text-[#B42318]">{errors.preferredDate}</p>
                  )}
                </div>

                <div className="sm:col-span-7 space-y-1.5">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-[#18261F]">
                    <Clock className="w-4 h-4 text-[#B0821A]" aria-hidden="true" />
                    <span>Preferred arrival time</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const isBooked = bookedSlotsForDate.has(slot);
                      const isSelected = preferredTime === slot && !isBooked;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isBooked}
                          onClick={() => setPreferredTime(slot)}
                          className={`px-3 py-2.5 min-h-[42px] rounded-md text-xs font-medium border tabular-nums transition-colors duration-150 ${
                            isBooked
                              ? 'bg-[#F4F7F5] border-[#E0E6E1] text-[#84948B] cursor-not-allowed line-through'
                              : isSelected
                              ? 'bg-[#0D3B2C] border-[#0D3B2C] text-white cursor-pointer'
                              : 'bg-white border-[#C9D3CB] text-[#18261F] hover:border-[#0D3B2C] hover:bg-[#F4F7F5] cursor-pointer'
                          }`}
                        >
                          {isBooked ? `${slot} (Booked)` : slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.preferredTime && (
                    <p className="text-xs text-[#B42318]">{errors.preferredTime}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Location in Ikorodu, Lagos */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-2 border-t border-[#EBF0EC]">
              <div className="sm:col-span-5 space-y-1.5">
                <label htmlFor="bk-area" className="block text-sm font-medium text-[#18261F]">
                  Area in Ikorodu / Lagos
                </label>
                <select
                  id="bk-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full h-11 px-3 rounded-md border border-[#C9D3CB] bg-white text-sm text-[#18261F]"
                >
                  {IKORODU_AREAS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-7 space-y-1.5">
                <label htmlFor="bk-address" className="block text-sm font-medium text-[#18261F]">
                  Street address or landmark
                </label>
                <input
                  id="bk-address"
                  type="text"
                  placeholder="e.g., 12 Eleshin Road, close to First Gate"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className={`w-full h-11 px-3 rounded-md border bg-white text-sm text-[#18261F] ${
                    errors.streetAddress ? 'border-[#B42318]' : 'border-[#C9D3CB]'
                  }`}
                />
                {errors.streetAddress && (
                  <p className="text-xs text-[#B42318]">{errors.streetAddress}</p>
                )}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="bk-name" className="block text-sm font-medium text-[#18261F]">
                  Full name
                </label>
                <input
                  id="bk-name"
                  type="text"
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full h-11 px-3 rounded-md border bg-white text-sm text-[#18261F] ${
                    errors.fullName ? 'border-[#B42318]' : 'border-[#C9D3CB]'
                  }`}
                />
                {errors.fullName && <p className="text-xs text-[#B42318]">{errors.fullName}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="bk-phone" className="block text-sm font-medium text-[#18261F]">
                  Phone number
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full h-11 px-3 rounded-md border bg-white text-sm text-[#18261F] tabular-nums ${
                    errors.phone ? 'border-[#B42318]' : 'border-[#C9D3CB]'
                  }`}
                />
                {errors.phone && <p className="text-xs text-[#B42318]">{errors.phone}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="bk-email" className="block text-sm font-medium text-[#18261F]">
                  Email address
                </label>
                <input
                  id="bk-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full h-11 px-3 rounded-md border bg-white text-sm text-[#18261F] ${
                    errors.email ? 'border-[#B42318]' : 'border-[#C9D3CB]'
                  }`}
                />
                {errors.email && <p className="text-xs text-[#B42318]">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bk-notes" className="block text-sm font-medium text-[#18261F]">
                Appliances or project notes <span className="text-[#4B5B52] font-normal">(optional)</span>
              </label>
              <textarea
                id="bk-notes"
                rows={3}
                placeholder="Tell us about key appliances (e.g., inverter ACs, freezer, water pump) or roof access details."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3 rounded-md border border-[#C9D3CB] bg-white text-sm text-[#18261F] resize-y"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#4B5B52]">
                Free preliminary site consultation within Ikorodu. No obligation to purchase.
              </p>
              <button
                type="submit"
                className="px-6 py-3 min-h-[48px] rounded-md bg-[#0D3B2C] text-white text-sm font-semibold hover:bg-[#14503C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Confirm Consultation Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
