import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';

import Sidebar from './components/Sidebar';
import BookingGrid from './pages/BookingGrid';
import TheScript from './pages/TheScript';
import BuyersChoice from './pages/BuyersChoice';
import PharmacyPulse from './pages/PharmacyPulse';
import TheLocalChoice from './pages/TheLocalChoice';
import { INITIAL_BOOKINGS } from './data/mockBookings';

const CHANNEL_ALIASES = {
  'Buyers Choice': "Buyer's Choice",
  'The Local Choice': 'TLC in store',
};

const normalizeChannel = (channel) => CHANNEL_ALIASES[channel] || channel;

export default function App() {
  const [bookingsData, setBookingsData] = useState(INITIAL_BOOKINGS);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveBooking = (selection) => {
    const { year, month } = selection;
    const channel = normalizeChannel(selection.channel || 'TheScript');
    const pageCount = Math.max(1, Number(selection.pages) || 1);

    setBookingsData((prev) => {
      const yearMonths = prev[year] || [];
      if (!yearMonths.length) return prev;

      let monthIdx = Number.isInteger(selection.monthIndex) ? selection.monthIndex : -1;
      if (monthIdx < 0 || monthIdx >= yearMonths.length) {
        monthIdx = yearMonths.findIndex((entry) => entry.month === month);
      }
      if (monthIdx < 0) return prev;

      const targetMonth = yearMonths[monthIdx];
      const allocations = [...targetMonth.allocations];
      const existingIdx = allocations.findIndex(
        (alloc) => normalizeChannel(alloc.filterKey || alloc.channel) === channel
      );

      if (existingIdx >= 0) {
        allocations[existingIdx] = {
          ...allocations[existingIdx],
          pages: pageCount,
        };
      } else {
        allocations.push({
          id: `${channel}-${Date.now()}`,
          channel,
          filterKey: channel,
          pages: pageCount,
        });
      }

      const updatedMonths = yearMonths.map((entry, idx) =>
        idx === monthIdx ? { ...entry, allocations } : entry
      );

      return { ...prev, [year]: updatedMonths };
    });
  };

  return (
    <div className="flex min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans antialiased">
      <Sidebar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 px-8 py-7 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/booking-grid" replace />} />
          <Route path="/home" element={<div className="h-full w-full" />} />
          <Route
            path="/booking-grid"
            element={<BookingGrid bookingsData={bookingsData} searchQuery={searchQuery} />}
          />
          <Route
            path="/booking-grid/the-script"
            element={<TheScript onSave={handleSaveBooking} />}
          />
          <Route
            path="/booking-grid/buyers-choice"
            element={<BuyersChoice onSave={handleSaveBooking} />}
          />
          <Route
            path="/booking-grid/pharmacy-pulse"
            element={<PharmacyPulse onSave={handleSaveBooking} />}
          />
          <Route
            path="/booking-grid/the-local-choice"
            element={<TheLocalChoice onSave={handleSaveBooking} />}
          />
          <Route path="*" element={<Navigate to="/booking-grid" replace />} />
        </Routes>
      </main>
    </div>
  );
}
