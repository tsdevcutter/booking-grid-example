import { useState } from 'react';
import { useNavigate } from 'react-router';
import { X } from 'lucide-react';

import { CHANNELS } from '../data/mockBookings';

const CHANNEL_ROUTE_MAP = {
  TheScript: '/booking-grid/the-script',
  "Buyer's Choice": '/booking-grid/buyers-choice',
  'Pharmacy Pulse': '/booking-grid/pharmacy-pulse',
  'TLC in store': '/booking-grid/the-local-choice',
};

const PUBLICATION_CHANNELS = CHANNELS.filter((channel) => channel.name !== 'All channels');

export default function AddBookingModal({
  year,
  months = [],
  initialMonthIndex = 0,
  initialChannel = "Buyer's Choice",
  initialPages = 16,
  onClose,
}) {
  const navigate = useNavigate();
  const [monthIndex, setMonthIndex] = useState(() =>
    Math.min(Math.max(initialMonthIndex, 0), Math.max(months.length - 1, 0))
  );
  const [channel, setChannel] = useState(initialChannel);
  const [pages, setPages] = useState(initialPages);

  const handleSubmit = (event) => {
    event.preventDefault();
    const targetMonth = months[monthIndex];
    if (!targetMonth) return;

    const selection = {
      year,
      monthIndex,
      month: targetMonth.month,
      channel,
      pages: Number(pages),
    };

    const targetPath = CHANNEL_ROUTE_MAP[channel] || '/booking-grid/the-script';
    onClose();
    navigate(targetPath, { state: selection });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[1px] p-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">
            Manage Publication Allocation
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Channel
            </label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-indigo-500"
            >
              {PUBLICATION_CHANNELS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Issue Month
            </label>
            <select
              value={monthIndex}
              onChange={(e) => setMonthIndex(Number(e.target.value))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-indigo-500"
            >
              {months.map((month, idx) => (
                <option key={month.month} value={idx}>
                  {month.month}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Allocated Pages
            </label>
            <input
              type="number"
              min={1}
              max={200}
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
              required
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#6342D8] hover:bg-[#5435C2] rounded-lg transition"
            >
              Create magazine
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
