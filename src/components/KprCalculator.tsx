import React, { useState, useEffect, useMemo } from 'react';
import {
  RESIDENCE_COLLECTION,
  ResidenceUnit,
  TERMS_CONDITIONS,
  PARTNER_BANKS,
  PartnerBank,
  PHONE_DISPLAY
} from '../data/residenceData';
import {
  Check,
  Copy,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Landmark,
  SlidersHorizontal
} from 'lucide-react';
import { BankLogo } from './BankLogo';

interface KprCalculatorProps {
  selectedUnitProp?: ResidenceUnit | null;
  onOpenBooking: () => void;
  onOpenSitePlan?: () => void;
}

const calculateMonthlyAnnuity = (principal: number, annualRatePercent: number, years: number): number => {
  if (principal <= 0 || years <= 0) return 0;
  const totalMonths = years * 12;
  if (annualRatePercent <= 0) {
    return Math.round(principal / totalMonths);
  }
  const monthlyRate = annualRatePercent / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  const payment = (principal * monthlyRate * factor) / (factor - 1);
  return Math.round(payment / 100) * 100;
};

export const KprCalculator: React.FC<KprCalculatorProps> = ({
  selectedUnitProp,
  onOpenBooking,
}) => {
  const [selectedUnitId, setSelectedUnitId] = useState(
    selectedUnitProp ? selectedUnitProp.id : RESIDENCE_COLLECTION[0].id
  );
  const [selectedBankId, setSelectedBankId] = useState<PartnerBank['id']>('btn');
  const [interestRate, setInterestRate] = useState<number>(PARTNER_BANKS[0].defaultRate);
  const [rateInputStr, setRateInputStr] = useState<string>(PARTNER_BANKS[0].defaultRate.toFixed(2));
  const [tenorYears, setTenorYears] = useState<5 | 10 | 15 | 20 | 25>(20);
  const [extraDp, setExtraDp] = useState<number>(0);
  const [copiedState, setCopiedState] = useState(false);

  useEffect(() => {
    if (selectedUnitProp) {
      setSelectedUnitId(selectedUnitProp.id);
    }
  }, [selectedUnitProp]);

  const unit =
    RESIDENCE_COLLECTION.find((u) => u.id === selectedUnitId) || RESIDENCE_COLLECTION[0];

  const activeBank =
    PARTNER_BANKS.find((b) => b.id === selectedBankId) || PARTNER_BANKS[0];

  const baseUnitFinancials = useMemo(() => {
    if (unit.id === 'tipe-90-98-grand') {
      return { harga: 1710000000, freeDp: 243000000 };
    }
    if (unit.id === 'tipe-90-84-pine') {
      return { harga: 1570000000, freeDp: 210000000 };
    }
    return { harga: 1450000000, freeDp: 200000000 };
  }, [unit.id]);

  const plafonKpr = Math.max(0, baseUnitFinancials.harga - baseUnitFinancials.freeDp - extraDp);

  const currentInstallment = useMemo(
    () => calculateMonthlyAnnuity(plafonKpr, interestRate, tenorYears),
    [plafonKpr, interestRate, tenorYears]
  );

  const totalPayment = currentInstallment * tenorYears * 12;
  const totalInterest = Math.max(0, totalPayment - plafonKpr);
  const principalRatio = totalPayment > 0 ? Math.min(100, Math.round((plafonKpr / totalPayment) * 100)) : 100;

  const tenorComparisons = useMemo(() => {
    const tenors: (10 | 15 | 20 | 25)[] = [10, 15, 20, 25];
    return tenors.map((yr) => ({
      years: yr,
      monthly: calculateMonthlyAnnuity(plafonKpr, interestRate, yr),
      recommendedForBank: yr <= activeBank.maxTenor
    }));
  }, [plafonKpr, interestRate, activeBank.maxTenor]);

  const handleSelectBank = (bank: PartnerBank) => {
    setSelectedBankId(bank.id);
    setInterestRate(bank.defaultRate);
    setRateInputStr(bank.defaultRate.toFixed(2));
    if (tenorYears > bank.maxTenor) {
      setTenorYears(bank.maxTenor as 20 | 25);
    }
  };

  const applyRate = (nextRate: number) => {
    const clamped = Math.min(15, Math.max(1, Math.round(nextRate * 100) / 100));
    setInterestRate(clamped);
    setRateInputStr(clamped.toFixed(2));
  };

  const handleRateInputChange = (val: string) => {
    setRateInputStr(val);
    const parsed = parseFloat(val.replace(',', '.'));
    if (!Number.isNaN(parsed) && parsed >= 0.5 && parsed <= 15) {
      setInterestRate(Math.round(parsed * 100) / 100);
    }
  };

  const handleRateInputBlur = () => {
    const parsed = parseFloat(rateInputStr.replace(',', '.'));
    if (Number.isNaN(parsed)) {
      setRateInputStr(interestRate.toFixed(2));
    } else {
      applyRate(parsed);
    }
  };

  const formatRupiah = (val: number) => {
    return 'Rp ' + Math.round(val).toLocaleString('id-ID');
  };

  const handleCopySummary = () => {
    const rateLabel = activeBank.scheme === 'Syariah' ? 'Margin Setara' : 'Suku Bunga';
    const text = `THE BIG TREES RESIDENCE — SIMULASI ANGSURAN KPR
Bank Rekanan: ${activeBank.name} (${activeBank.program})
Skema: ${activeBank.scheme}
Unit: ${unit.name}
Harga Jual: ${formatRupiah(baseUnitFinancials.harga)}
FREE DP UNIT: ${formatRupiah(baseUnitFinancials.freeDp)} (Subsidi Developer)${
      extraDp > 0 ? `\nDP Tambahan Konsumen: ${formatRupiah(extraDp)}` : ''
    }
Plafon KPR: ${formatRupiah(plafonKpr)}
Booking Fee: Rp 5.000.000 (100% Refundable jika KPR ditolak)
${rateLabel}: ${interestRate.toFixed(2)}% / tahun
Tenor: ${tenorYears} Tahun
Estimasi Angsuran: ${formatRupiah(currentInstallment)} / bulan
-------------------------------------------------
Lokasi: Jl. Raya Soreang - Banjaran, Bandung
Developer: PT. Baraya Cikal Abadi · Hotline ${PHONE_DISPLAY}`;

    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 3000);
  };

  const waConsultationLink = `https://wa.me/6281320150418?text=${encodeURIComponent(
    `Halo Marketing The Big Trees Residence, saya ingin konsultasi simulasi KPR via ${activeBank.name} (${activeBank.program}) untuk ${unit.name} dengan suku bunga ${interestRate.toFixed(2)}%, tenor ${tenorYears} Tahun (Estimasi Angsuran ${formatRupiah(currentInstallment)}/bulan)${
      extraDp > 0 ? ` dan DP tambahan ${formatRupiah(extraDp)}` : ' dengan promo Free DP'
    }. Mohon info kelengkapan berkas & jadwal survey.`
  )}`;

  const extraDpOptions = [
    { label: 'Free DP (Rp 0)', value: 0 },
    { label: '+ Rp 50 Jt', value: 50000000 },
    { label: '+ Rp 100 Jt', value: 100000000 },
    { label: '+ Rp 200 Jt', value: 200000000 },
  ];

  return (
    <section id="simulasi-kpr" className="py-24 lg:py-28 bg-slate-50 border-t border-slate-200/80 relative">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 mb-3">
              <Landmark className="w-4 h-4 text-emerald-700" />
              <span>Simulasi Angsuran & Perbankan Rekanan Resmi</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 tracking-tight leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Kalkulator Angsuran KPR Multi-Bank
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              The Big Trees Residence bekerja sama resmi dengan{' '}
              <strong className="text-slate-900 font-semibold">
                Bank BTN, BSN, Bank DKI, BRI, Mandiri, dan BNI
              </strong>
              . Pilih bank rekanan dan sesuaikan suku bunga atau margin sesuai program promo maupun simulasi floating yang Anda inginkan.
            </p>
          </div>

          <div className="text-xs text-slate-500 font-medium lg:text-right shrink-0">
            <div className="text-slate-900 font-semibold">6 Bank Rekanan · Konvensional & Syariah</div>
            <div className="mt-0.5">Suku bunga dapat diubah bebas · Hitung otomatis real-time</div>
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Bank, Unit, Interest Rate & Tenor Controls */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-8 rounded-lg">
            {/* 1. Partner Bank Selector */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <label className="text-xs font-semibold text-slate-800 tracking-wide">
                  1. Pilih Bank Rekanan KPR
                </label>
                <span className="text-xs text-slate-500">
                  Aktif: <strong className="text-emerald-800">{activeBank.name}</strong> · {activeBank.scheme}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PARTNER_BANKS.map((bank) => {
                  const isActive = bank.id === selectedBankId;
                  return (
                    <button
                      key={bank.id}
                      type="button"
                      onClick={() => handleSelectBank(bank)}
                      className={`group p-3.5 text-left border rounded-md transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'border-emerald-700 bg-emerald-50/50 shadow-xs ring-1 ring-emerald-700/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="bg-white border border-slate-100 rounded-xs px-2 py-1 flex items-center shrink-0">
                          <BankLogo bankId={bank.id} size="sm" className="h-5 max-w-[96px]" />
                        </div>
                        <span className="text-[11px] font-mono font-semibold text-emerald-700 tabular-nums shrink-0">
                          {bank.defaultRate.toFixed(2)}%
                        </span>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-slate-900 leading-tight">
                          {bank.name}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                          {bank.program}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Bank Context Line */}
              <div className="mt-3 px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-md flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  <strong className="text-slate-900">{activeBank.fullName}</strong> — {activeBank.highlight}.
                </span>
                <span className="font-mono text-[11px] text-emerald-800 font-semibold shrink-0">
                  Maks. Tenor {activeBank.maxTenor} Thn
                </span>
              </div>
            </div>

            {/* 2. Select Unit */}
            <div className="pt-6 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-800 tracking-wide mb-3.5">
                2. Pilih Tipe Unit Hunian
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {RESIDENCE_COLLECTION.map((item) => {
                  const isSelected = selectedUnitId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedUnitId(item.id)}
                      className={`p-3.5 text-left border rounded-md transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-emerald-700 bg-emerald-50/60 shadow-xs ring-1 ring-emerald-700/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="text-[11px] font-medium text-emerald-700">{item.badge}</div>
                      <div className="font-serif text-base font-semibold text-slate-900 mt-0.5 truncate">
                        {item.name}
                      </div>
                      <div className="text-xs font-mono text-slate-600 mt-1 tabular-nums">
                        {item.priceFormatted}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Custom Flexible Interest Rate Control */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label
                    htmlFor="custom-interest-rate"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 tracking-wide"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
                    <span>
                      3. Atur {activeBank.scheme === 'Syariah' ? 'Margin Setara' : 'Suku Bunga'} KPR (% per tahun)
                    </span>
                  </label>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Geser slider, klik opsi cepat, atau ketik angka bunga sendiri sesuai promo bank pilihan Anda.
                  </p>
                </div>

                {/* Direct Numeric Input + Stepper */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyRate(interestRate - 0.25)}
                    aria-label="Kurangi suku bunga 0.25%"
                    className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-md transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <div className="relative">
                    <input
                      id="custom-interest-rate"
                      type="text"
                      inputMode="decimal"
                      value={rateInputStr}
                      onChange={(e) => handleRateInputChange(e.target.value)}
                      onBlur={handleRateInputBlur}
                      className="w-24 h-9 bg-white border border-slate-300 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 rounded-md pl-3 pr-7 text-sm font-mono font-bold text-slate-900 text-right tabular-nums focus:outline-none"
                    />
                    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-slate-500 pointer-events-none">
                      %
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => applyRate(interestRate + 0.25)}
                    aria-label="Tambah suku bunga 0.25%"
                    className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-md transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  {Math.abs(interestRate - activeBank.defaultRate) > 0.001 && (
                    <button
                      type="button"
                      onClick={() => applyRate(activeBank.defaultRate)}
                      title={`Reset ke promo default ${activeBank.name} (${activeBank.defaultRate.toFixed(2)}%)`}
                      className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200 rounded-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Range Slider */}
              <div className="pt-1">
                <input
                  type="range"
                  min={2.5}
                  max={12}
                  step={0.05}
                  value={Math.min(12, Math.max(2.5, interestRate))}
                  onChange={(e) => applyRate(parseFloat(e.target.value))}
                  aria-label="Slider suku bunga KPR"
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-700"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1.5 tabular-nums">
                  <span>2.50% (Promo)</span>
                  <span>5.00%</span>
                  <span>7.50%</span>
                  <span>10.00%</span>
                  <span>12.00% (Floating)</span>
                </div>
              </div>

              {/* Quick Preset Rate Buttons for Active Bank */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-slate-500 font-medium mr-1">
                  Opsi cepat {activeBank.code}:
                </span>
                {activeBank.rateOptions.map((rateOpt) => {
                  const isCurrent = Math.abs(interestRate - rateOpt) < 0.01;
                  return (
                    <button
                      key={rateOpt}
                      type="button"
                      onClick={() => applyRate(rateOpt)}
                      className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                        isCurrent
                          ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-600 hover:text-emerald-800'
                      }`}
                    >
                      {rateOpt.toFixed(2)}%
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Tenor & Optional Extra DP */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tenor Selection */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-slate-800 font-semibold">4. Jangka Waktu (Tenor)</span>
                  <span className="text-emerald-700 font-mono font-semibold tabular-nums">{tenorYears} Tahun</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {([5, 10, 15, 20, 25] as const).map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setTenorYears(year)}
                      className={`py-2.5 text-xs font-mono transition-colors cursor-pointer text-center rounded-md tabular-nums ${
                        tenorYears === year
                          ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {year}Th
                    </button>
                  ))}
                </div>
                {tenorYears > activeBank.maxTenor && (
                  <p className="text-[11px] text-amber-800 mt-2">
                    * Catatan: Tenor reguler {activeBank.name} umumnya s.d {activeBank.maxTenor} tahun (simulasi tetap dihitung untuk perbandingan).
                  </p>
                )}
              </div>

              {/* Optional Extra DP */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-slate-800 font-semibold">5. DP Tambahan (Opsional)</span>
                  <span className="text-emerald-700 font-mono font-semibold tabular-nums">
                    {extraDp === 0 ? 'Free DP' : formatRupiah(extraDp)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {extraDpOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setExtraDp(opt.value)}
                      className={`py-2 px-2.5 text-[11px] font-mono transition-colors cursor-pointer text-center rounded-md whitespace-nowrap ${
                        extraDp === opt.value
                          ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Terms and Conditions Box */}
            <div className="p-4 bg-slate-50 border border-slate-200/80 space-y-2 rounded-md">
              <div className="text-xs text-slate-800 font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Ketentuan Pembiayaan KPR & Jaminan Booking:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                {TERMS_CONDITIONS.slice(0, 4).map((term, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-700 font-mono font-semibold text-[11px] mt-0.5">{i + 1}.</span>
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Sticky Financial Summary Sheet */}
          <div className="lg:col-span-5 bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between rounded-lg lg:sticky lg:top-24">
            <div>
              {/* Active Bank Header */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xs px-2.5 py-1.5 shrink-0">
                    <BankLogo bankId={activeBank.id} size="sm" className="h-5 max-w-[96px]" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {activeBank.program}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {activeBank.scheme} · Maks. {activeBank.maxTenor} Thn
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-700 tabular-nums shrink-0">
                  {interestRate.toFixed(2)}% / thn
                </span>
              </div>

              {/* Main Monthly Installment Display */}
              <div className="py-6 border-b border-slate-100 text-center">
                <div className="text-xs text-slate-500 font-medium mb-1">
                  Estimasi Angsuran per Bulan ({tenorYears} Tahun)
                </div>
                <div className="text-3xl sm:text-4xl font-serif text-emerald-800 font-bold tabular-nums tracking-tight">
                  {formatRupiah(currentInstallment)}
                </div>
                <div className="text-[11px] text-slate-500 mt-1.5">
                  {activeBank.scheme === 'Syariah' ? 'Margin setara' : 'Suku bunga'}{' '}
                  <strong className="text-slate-700 font-mono">{interestRate.toFixed(2)}%</strong> ·{' '}
                  {unit.name}
                </div>
              </div>

              {/* Principal vs Interest Proportion Bar */}
              <div className="py-4 border-b border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-600 font-medium">Komposisi Total Bayar ({tenorYears} Thn)</span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    Pokok {principalRatio}% · {activeBank.scheme === 'Syariah' ? 'Margin' : 'Bunga'} {100 - principalRatio}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-emerald-700 transition-all duration-300"
                    style={{ width: `${principalRatio}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                  <span>Pokok: {formatRupiah(plafonKpr)}</span>
                  <span>Est. {activeBank.scheme === 'Syariah' ? 'Margin' : 'Bunga'}: {formatRupiah(totalInterest)}</span>
                </div>
              </div>

              {/* Financial Line Items */}
              <div className="py-4 space-y-2.5 text-xs border-b border-slate-100">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Harga Jual Unit</span>
                  <span className="text-slate-900 font-mono font-semibold tabular-nums">
                    {formatRupiah(baseUnitFinancials.harga)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-emerald-800">
                  <span className="font-medium flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Free DP Unit (Subsidi)</span>
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    - {formatRupiah(baseUnitFinancials.freeDp)}
                  </span>
                </div>

                {extraDp > 0 && (
                  <div className="flex items-center justify-between text-slate-600">
                    <span>DP Tambahan Konsumen</span>
                    <span className="text-slate-900 font-mono font-semibold tabular-nums">
                      - {formatRupiah(extraDp)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-slate-800 pt-2 border-t border-slate-100">
                  <span className="font-semibold">Plafon Pengajuan KPR</span>
                  <span className="text-slate-900 font-mono font-bold tabular-nums">
                    {formatRupiah(plafonKpr)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-700">
                  <span>Uang Booking Fee (100% Refundable)</span>
                  <span className="text-emerald-800 font-mono font-bold tabular-nums">Rp 5.000.000</span>
                </div>
              </div>

              {/* Quick Tenor Comparison Table */}
              <div className="py-4 border-b border-slate-100">
                <div className="text-[11px] font-semibold text-slate-700 mb-2.5">
                  Perbandingan Angsuran di Bunga {interestRate.toFixed(2)}%
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {tenorComparisons.map((row) => {
                    const isSelectedTenor = tenorYears === row.years;
                    return (
                      <button
                        key={row.years}
                        type="button"
                        onClick={() => setTenorYears(row.years)}
                        className={`p-2.5 text-left rounded-md border transition-colors cursor-pointer ${
                          isSelectedTenor
                            ? 'bg-emerald-50 border-emerald-700'
                            : 'bg-slate-50/70 border-slate-200/80 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                          <span>Tenor {row.years} Tahun</span>
                          {!row.recommendedForBank && (
                            <span className="text-amber-700">Est.</span>
                          )}
                        </div>
                        <div
                          className={`text-xs font-mono font-bold mt-0.5 tabular-nums ${
                            isSelectedTenor ? 'text-emerald-800' : 'text-slate-900'
                          }`}
                        >
                          {formatRupiah(row.monthly)}
                          <span className="text-[10px] font-normal text-slate-500">/bln</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full py-3.5 px-4 text-xs tracking-wide font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm rounded-md whitespace-nowrap"
              >
                <span>Proses Booking Kavling (Rp 5 Jt)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={waConsultationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-md whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Tanya via WA</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-md whitespace-nowrap"
                >
                  {copiedState ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="text-emerald-700 font-semibold">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Salin Hasil</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
