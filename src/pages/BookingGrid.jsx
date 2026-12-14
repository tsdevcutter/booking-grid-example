import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

import { CHANNELS, CHANNEL_DOT_MAP } from '../data/mockBookings';
import AddBookingModal from '../components/AddBookingModal';

const YEARS = [2025, 2026, 2027];

export default function BookingGrid({ bookingsData, searchQuery = '' }) {
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedChannel, setSelectedChannel] = useState('All channels');
  const [modal, setModal] = useState(null);

  const currentMonths = bookingsData[selectedYear] || [];

  const openAddModal = (monthIndex = 0, existingAllocation = null) => {
    setModal({
      monthIndex,
      channel: existingAllocation
        ? existingAllocation.filterKey || existingAllocation.channel
        : "Buyer's Choice",
      pages: existingAllocation ? existingAllocation.pages : 16,
    });
  };

  const closeModal = () => setModal(null);

  return (
    <div className="max-w-[1360px]">
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight text-gray-900 leading-tight">
            Booking grid {selectedYear}
          </h1>
          <p className="text-[13.5px] text-gray-500 mt-1">
            Annual magazine booking schedule by month. Click any publication to view and manage allocations.
          </p>
        </div>

        {/* Year Switcher & Add Booking CTA */}
        <div className="flex items-center gap-3 self-start">
          <div className="flex items-center bg-white border border-gray-200/90 rounded-lg px-2 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <button
              type="button"
              onClick={() => setSelectedYear((y) => Math.max(2025, y - 1))}
              className="p-1 text-gray-400 hover:text-gray-700 transition"
              aria-label="Previous year"
            >
              <ChevronLeft size={14} />
            </button>
            {YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-2.5 py-1 text-[12.5px] rounded-md transition ${
                  selectedYear === yr
                    ? 'font-bold text-gray-900 bg-gray-100/80'
                    : 'font-medium text-gray-400 hover:text-gray-700'
                }`}
              >
                {yr}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedYear((y) => Math.min(2027, y + 1))}
              className="p-1 text-gray-400 hover:text-gray-700 transition"
              aria-label="Next year"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => openAddModal(0)}
            className="flex items-center gap-1.5 bg-[#6342D8] hover:bg-[#5435C2] text-white text-[13px] font-semibold px-4 py-2 rounded-lg shadow-sm transition cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add booking</span>
          </button>
        </div>
      </div>

      {/* Channel Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mt-6 mb-6">
        {CHANNELS.map((ch) => {
          const isSelected = selectedChannel === ch.name;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChannel(ch.name)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition cursor-pointer ${
                isSelected
                  ? 'bg-[#18181B] text-white shadow-xs'
                  : 'bg-white text-gray-700 border border-gray-200/80 hover:border-gray-300'
              }`}
            >
              {ch.dotColor && <span className={`w-2 h-2 rounded-full ${ch.dotColor}`} />}
              <span>{ch.name}</span>
            </button>
          );
        })}
      </div>

      {/* 12-Month Grid (4 columns x 3 rows) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentMonths.map((item, monthIdx) => {
          const visibleAllocations = item.allocations.filter((alloc) => {
            const matchesChannel =
              selectedChannel === 'All channels' ||
              (alloc.filterKey || alloc.channel) === selectedChannel;
            const matchesSearch =
              !searchQuery.trim() ||
              alloc.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.month.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesChannel && matchesSearch;
          });

          return (
            <div
              key={item.month}
              className="bg-white rounded-2xl border border-gray-200/75 p-4 min-h-[192px] flex flex-col shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            >
              <div className="mb-3.5">
                <h2 className="text-[15px] font-bold text-gray-900 leading-snug">
                  {item.month}
                </h2>
                <p className="text-[12px] text-gray-400 mt-0.5">{item.subtitle}</p>
              </div>

              <div className="space-y-2">
                {visibleAllocations.map((alloc) => {
                  const dotClass = CHANNEL_DOT_MAP[alloc.channel] || 'bg-indigo-500';
                  return (
                    <button
                      key={alloc.id}
                      type="button"
                      onClick={() => openAddModal(monthIdx, alloc)}
                      className="w-full flex items-center justify-between bg-[#F8F8FA] hover:bg-[#F1F1F5] border border-gray-100 rounded-lg px-3 py-2 text-left transition cursor-pointer group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} />
                        <span className="text-[12.5px] font-medium text-gray-800 truncate">
                          {alloc.channel}
                        </span>
                      </span>
                      <span className="bg-[#EFEFF2] group-hover:bg-white text-gray-600 text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 transition">
                        {alloc.pages} pages
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <AddBookingModal
          year={selectedYear}
          months={currentMonths}
          initialMonthIndex={modal.monthIndex}
          initialChannel={modal.channel}
          initialPages={modal.pages}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
