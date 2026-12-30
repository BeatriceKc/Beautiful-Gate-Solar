import { useMemo, useState } from 'react';
import { ArrowRight, BatteryCharging, Leaf, Sun } from 'lucide-react';
import {
  calculateSolarEstimate,
  formatNaira,
  type CalculatorEstimate,
  type PropertyType,
} from '../data/store';

interface SolarSavingsCalculatorProps {
  onApplyEstimate: (estimate: CalculatorEstimate) => void;
}

const PROPERTY_OPTIONS: PropertyType[] = [
  'Home / Residential',
  'Office / Commercial',
  'Business / Industrial',
];

const BACKUP_OPTIONS = [
  { label: '6 hrs', value: 6 },
  { label: '10 hrs', value: 10 },
  { label: '14 hrs', value: 14 },
  { label: '18+ hrs', value: 18 },
];

export function SolarSavingsCalculator({ onApplyEstimate }: SolarSavingsCalculatorProps) {
  const [monthlySpend, setMonthlySpend] = useState(180000);
  const [propertyType, setPropertyType] = useState<PropertyType>('Home / Residential');
  const [backupHours, setBackupHours] = useState(10);

  const estimate = useMemo(
    () => calculateSolarEstimate(monthlySpend, propertyType, backupHours),
    [monthlySpend, propertyType, backupHours]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Left Inputs */}
      <div className="lg:col-span-6 bg-white border border-[#DBE2DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-7">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium text-[#8F6811] mb-1.5">Interactive Estimator</p>
            <h3 className="text-2xl font-semibold text-[#0D3B2C] tracking-tight">
              Configure your current power spend
            </h3>
            <p className="text-sm text-[#4B5B52] mt-1.5">
              Calibrated for Lagos sunlight (4.8 peak sun hours/day) and local grid plus generator
              costs.
            </p>
          </div>

          {/* Property Type Segmented Control */}
          <div className="space-y-2.5">
            <label className="block text-sm font-medium text-[#18261F]">Property type</label>
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-[#F4F7F5] rounded-lg"
              role="group"
              aria-label="Property type"
            >
              {PROPERTY_OPTIONS.map((option) => {
                const active = propertyType === option;
                const shortLabel = option.split(' / ')[0];
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPropertyType(option)}
                    className={`px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0D3B2C] shadow-xs'
                        : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Monthly Spend Slider */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="monthly-spend-range" className="text-sm font-medium text-[#18261F]">
                Monthly electricity &amp; fuel spend
              </label>
              <span className="font-mono text-lg font-semibold text-[#0D3B2C] tabular-nums">
                {formatNaira(monthlySpend)}
              </span>
            </div>
            <input
              id="monthly-spend-range"
              type="range"
              min={50000}
              max={1200000}
              step={10000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="w-full h-2 bg-[#DBE2DC] rounded-lg appearance-none cursor-pointer accent-[#0D3B2C]"
            />
            <div className="flex items-center justify-between text-xs text-[#4B5B52] font-mono tabular-nums">
              <span>₦50,000</span>
              <span>₦600,000</span>
              <span>₦1,200,000</span>
            </div>
          </div>

          {/* Overnight Backup Hours */}
          <div className="space-y-2.5">
            <label className="block text-sm font-medium text-[#18261F]">
              Desired battery backup duration
            </label>
            <div
              className="grid grid-cols-4 gap-1.5 p-1 bg-[#F4F7F5] rounded-lg"
              role="group"
              aria-label="Desired battery backup duration"
            >
              {BACKUP_OPTIONS.map((opt) => {
                const active = backupHours === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBackupHours(opt.value)}
                    className={`px-2 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors duration-150 cursor-pointer tabular-nums ${
                      active
                        ? 'bg-white text-[#0D3B2C] shadow-xs'
                        : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#4B5B52] border-t border-[#E6ECE7] pt-4 leading-relaxed">
          Note: Estimates provide a planning baseline. Exact panel count and inverter ratings are
          confirmed during your physical site inspection in Ikorodu or greater Lagos.
        </p>
      </div>

      {/* Right Computed Output */}
      <div className="lg:col-span-6 bg-[#0D3B2C] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#1D5441] pb-5">
            <div>
              <p className="text-xs font-medium text-[#E4BD57] mb-1">Estimated Monthly Savings</p>
              <p className="font-mono text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-tight">
                {formatNaira(estimate.estimatedMonthlySavings)}
              </p>
              <p className="text-sm text-[#CBE0D4] mt-1 tabular-nums">
                {formatNaira(estimate.estimatedAnnualSavings)} saved per year
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-[#CBE0D4]">Estimated Payback</p>
              <p className="font-mono text-2xl font-semibold text-[#E4BD57] tabular-nums mt-0.5">
                {estimate.paybackYears} yrs
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#CBE0D4]">
                <Sun className="w-3.5 h-3.5 text-[#E4BD57]" aria-hidden="true" />
                <span>Solar Array</span>
              </div>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {estimate.systemSizeKw} kW
              </p>
              <p className="text-xs text-[#AFC8BA]">Panels recommended</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#CBE0D4]">
                <BatteryCharging className="w-3.5 h-3.5 text-[#E4BD57]" aria-hidden="true" />
                <span>Inverter &amp; Battery</span>
              </div>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {estimate.inverterKva} kVA
              </p>
              <p className="text-xs text-[#AFC8BA] tabular-nums">
                {estimate.batteryKwh} kWh LiFePO4
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#CBE0D4]">
                <Leaf className="w-3.5 h-3.5 text-[#E4BD57]" aria-hidden="true" />
                <span>CO₂ Avoided</span>
              </div>
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {(estimate.co2SavedKgPerYear / 1000).toFixed(1)} t/yr
              </p>
              <p className="text-xs text-[#AFC8BA]">Cleaner Lagos air</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#1D5441] flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-[#CBE0D4]">Estimated turnkey investment</span>
            <span className="font-mono font-semibold text-[#E4BD57] tabular-nums">
              ~{formatNaira(estimate.estimatedSystemCost)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onApplyEstimate(estimate)}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#E4BD57] text-[#08261C] text-sm font-semibold hover:bg-[#ECC96C] transition-colors duration-150 cursor-pointer"
        >
          <span>Book Site Inspection With This Estimate</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
