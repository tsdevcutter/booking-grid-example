import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DEFAULT_SPECIAL_LABELS = {
  1: 'Cover',
  2: 'Lets talk',
  3: 'Index',
  23: 'CJM Pull out',
  24: 'CJM Pull out',
  25: 'CJM Pull out',
  26: 'CJM Pull out',
  27: 'CJM Pull out',
  28: 'CJM Pull out',
  29: 'CJM Pull out',
  30: 'CJM Pull out',
  52: 'Special feature',
};

function buildInitialPages(totalPages) {
  const count = Math.max(1, Number(totalPages) || 52);
  return Array.from({ length: count }, (_, idx) => {
    const pageNum = idx + 1;
    const specialLabel = DEFAULT_SPECIAL_LABELS[pageNum] || null;
    const isDark =
      pageNum === 1 ||
      pageNum === 2 ||
      pageNum === 3 ||
      (pageNum >= 23 && pageNum <= 30);
    const isSpecialHighlight = pageNum === 52;

    return {
      pageNumber: pageNum,
      specialLabel,
      variant: isSpecialHighlight ? 'gold' : isDark ? 'dark' : 'light',
      supplier: '',
    };
  });
}

function resolveInitialMonthIndex(selection) {
  if (Number.isInteger(selection?.monthIndex)) {
    return Math.min(Math.max(selection.monthIndex, 0), MONTHS.length - 1);
  }
  const monthName = selection?.month ? selection.month.split(' ')[0] : 'January';
  const idx = MONTHS.findIndex((m) =>
    m.toLowerCase().startsWith(monthName.toLowerCase())
  );
  return idx >= 0 ? idx : 0;
}

function TheScript({ onSave }) {
  const location = useLocation();
  const navigate = useNavigate();
  const selection = location.state || {};

  const initialYear = selection.year || 2026;
  const initialMonthIdx = resolveInitialMonthIndex(selection);
  const initialPageCount = Number(selection.pages) || 52;

  const [year, setYear] = useState(initialYear);
  const [monthIdx, setMonthIdx] = useState(initialMonthIdx);
  const [pages, setPages] = useState(() => buildInitialPages(initialPageCount));
  const [notes, setNotes] = useState('');
  const [moreNotes, setMoreNotes] = useState('');

  // Supplier assignment modal state
  const [activePageNum, setActivePageNum] = useState(null);
  const [supplierInput, setSupplierInput] = useState('');
  const [labelInput, setLabelInput] = useState('');

  const currentMonthLabel = MONTHS[monthIdx];

  const handleBack = () => navigate('/booking-grid');

  const openPageModal = (pageItem) => {
    setActivePageNum(pageItem.pageNumber);
    setSupplierInput(pageItem.supplier || '');
    setLabelInput(pageItem.specialLabel || '');
  };

  const handleAssignSupplier = (e) => {
    e.preventDefault();
    if (activePageNum === null) return;

    setPages((prev) =>
      prev.map((p) => {
        if (p.pageNumber !== activePageNum) return p;
        const trimmedSupplier = supplierInput.trim();
        const trimmedLabel = labelInput.trim();
        return {
          ...p,
          supplier: trimmedSupplier,
          specialLabel: trimmedLabel || null,
        };
      })
    );
    setActivePageNum(null);
  };

  const handleQuickAddSupplier = () => {
    const firstUnassigned = pages.find((p) => !p.supplier && p.pageNumber > 3);
    openPageModal(firstUnassigned || pages[0]);
  };

  const handleSaveFlatPlan = () => {
    if (onSave) {
      onSave({
        ...selection,
        channel: selection.channel || 'TheScript',
        year,
        monthIndex: monthIdx,
        month: `${currentMonthLabel.slice(0, 3)} ${year}`,
        pages: pages.length,
        meta: {
          pages,
          notes,
          moreNotes,
        },
      });
    }
    navigate('/booking-grid');
  };

  return (
    <div className="max-w-[1360px]">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between text-[12px] text-gray-400 mb-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleBack}
            className="hover:text-gray-700 transition cursor-pointer"
          >
            Booking grid
          </button>
          <span>/</span>
          <span className="text-gray-500">TheScript</span>
          <span>/</span>
          <span className="text-gray-500">
            {currentMonthLabel} {year}
          </span>
        </div>

        {onSave && (
          <button
            type="button"
            onClick={handleSaveFlatPlan}
            className="text-xs font-semibold text-[#6342D8] hover:underline cursor-pointer"
          >
            Save &amp; return to grid
          </button>
        )}
      </div>

      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight text-gray-900 leading-tight">
            TheScript — {currentMonthLabel} {year}
          </h1>
          <p className="text-[13.5px] text-gray-500 mt-1">
            {pages.length}-page flat plan allocation. Select any page panel to assign a supplier booking.
          </p>
        </div>

        {/* Right Controls: Year Switcher + Month Pill + Add Supplier Booking */}
        <div className="flex flex-wrap items-center gap-2.5 self-start">
          <div className="flex items-center bg-white border border-gray-200/90 rounded-lg px-2 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <button
              type="button"
              onClick={() => setYear((y) => Math.max(2025, y - 1))}
              className="p-1 text-gray-400 hover:text-gray-700 transition cursor-pointer"
              aria-label="Previous year"
            >
              <ChevronLeft size={14} />
            </button>
            {[2025, 2026, 2027].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYear(yr)}
                className={`px-2.5 py-1 text-[12.5px] rounded-md transition cursor-pointer ${
                  year === yr
                    ? 'font-bold text-gray-900 bg-gray-100/80'
                    : 'font-medium text-gray-400 hover:text-gray-700'
                }`}
              >
                {yr}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setYear((y) => Math.min(2027, y + 1))}
              className="p-1 text-gray-400 hover:text-gray-700 transition cursor-pointer"
              aria-label="Next year"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMonthIdx((prev) => (prev + 1) % MONTHS.length)}
            className="bg-white border border-gray-200/90 text-gray-700 text-[12.5px] font-medium px-3.5 py-1.5 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-gray-300 transition cursor-pointer"
            title="Click to cycle month"
          >
            {currentMonthLabel}
          </button>

          <button
            type="button"
            onClick={handleQuickAddSupplier}
            className="inline-flex items-center gap-1.5 bg-[#6342D8] hover:bg-[#5435C2] text-white text-[13px] font-semibold px-4 py-2 rounded-lg shadow-sm transition cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add supplier booking</span>
          </button>
        </div>
      </div>

      {/* 5-Column Flat Plan Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
        {pages.map((item) => {
          const isDark = item.variant === 'dark';
          const isGold = item.variant === 'gold';
          const isAssigned = Boolean(item.supplier && item.supplier.trim());

          const cardClasses = isAssigned
            ? 'bg-emerald-50 border border-emerald-400 text-emerald-900 shadow-[0_1px_3px_rgba(16,185,129,0.18)]'
            : isGold
              ? 'bg-[#FFFDF7] border border-amber-300/90'
              : isDark
                ? 'bg-[#252932] border border-[#252932] text-white'
                : 'bg-white border border-gray-200/80 text-gray-900';

          const rightBadgeClasses = isAssigned
            ? 'bg-emerald-600 text-white border border-emerald-600 font-semibold hover:bg-emerald-700'
            : isGold
              ? 'bg-[#FEF3C7] text-[#B45309] border border-amber-200/80 font-medium'
              : isDark
                ? 'bg-white/10 hover:bg-white/15 text-gray-200 border border-white/10'
                : 'bg-[#F8F8FA] hover:bg-[#F1F1F5] text-gray-500 border border-gray-200/70';

          return (
            <div
              key={item.pageNumber}
              onClick={() => openPageModal(item)}
              className={`rounded-xl px-4 py-3 min-h-[108px] flex items-center justify-between gap-2 transition hover:brightness-[0.99] cursor-pointer select-none ${cardClasses}`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[13px] font-bold leading-tight ${
                    isAssigned
                      ? 'text-emerald-900'
                      : isDark
                        ? 'text-white'
                        : 'text-gray-900'
                  }`}
                >
                  Pg {item.pageNumber}
                </div>
                {isAssigned ? (
                  <div
                    className="text-[12px] font-semibold leading-tight mt-1 truncate text-emerald-700"
                    title={item.supplier}
                  >
                    {item.supplier}
                  </div>
                ) : item.specialLabel ? (
                  <div className="text-[11px] leading-tight mt-0.5 truncate text-gray-400">
                    {item.specialLabel}
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openPageModal(item);
                }}
                className={`text-[11px] px-2.5 py-1 rounded-md shrink-0 transition cursor-pointer ${rightBadgeClasses}`}
              >
                {isAssigned
                  ? 'Edit'
                  : isGold && !item.specialLabel
                    ? 'Special feature'
                    : '+ Add supplier'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Notes & Editorial Annotations Section */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <h2 className="text-[14px] font-bold text-gray-900 mb-4">
          Notes &amp; Editorial Annotations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-500 text-[10px] font-semibold flex items-center justify-center">
                1
              </span>
              <span className="text-[12px] font-semibold text-gray-700">Notes</span>
            </div>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={`Enter publication notes, special instructions, and supplier booking comments for the ${currentMonthLabel} issue...`}
              className="w-full resize-none bg-transparent text-[12.5px] text-gray-700 placeholder-gray-400 outline-none focus:bg-gray-50/70 rounded-lg p-1.5 -ml-1.5 transition"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-500 text-[10px] font-semibold flex items-center justify-center">
                2
              </span>
              <span className="text-[12px] font-semibold text-gray-700">More</span>
            </div>
            <textarea
              rows={2}
              value={moreNotes}
              onChange={(e) => setMoreNotes(e.target.value)}
              placeholder="Additional editorial notes, print specs, inserts, or layout overrides..."
              className="w-full resize-none bg-transparent text-[12.5px] text-gray-700 placeholder-gray-400 outline-none focus:bg-gray-50/70 rounded-lg p-1.5 -ml-1.5 transition"
            />
          </div>
        </div>
      </div>

      {/* Assign Supplier / Page Annotation Modal */}
      {activePageNum !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[1px] p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Page {activePageNum} — Supplier Booking
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  TheScript · {currentMonthLabel} {year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePageNum(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAssignSupplier} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Supplier Name
                </label>
                <input
                  type="text"
                  value={supplierInput}
                  onChange={(e) => setSupplierInput(e.target.value)}
                  placeholder="e.g. Aspen Pharmacare"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#6342D8]"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Section / Pull-Out Tag
                </label>
                <input
                  type="text"
                  value={labelInput}
                  onChange={(e) => setLabelInput(e.target.value)}
                  placeholder="e.g. CJM Pull out, Cover, Special feature"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#6342D8]"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActivePageNum(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#6342D8] hover:bg-[#5435C2] rounded-lg transition cursor-pointer"
                >
                  Assign booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TheScript;
