import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ArrowLeft, Save } from 'lucide-react';

const CHANNEL = 'TLC in store';
const TITLE = 'The Local Choice';

export default function TheLocalChoice({ onSave }) {
  const location = useLocation();
  const navigate = useNavigate();
  const selection = location.state || {};

  const year = selection.year || 2026;
  const month = selection.month || `Jan ${year}`;
  const monthIndex = Number.isInteger(selection.monthIndex) ? selection.monthIndex : 0;

  const [pages, setPages] = useState(Number(selection.pages) || 4);
  const [notes, setNotes] = useState('');

  const handleBack = () => navigate('/booking-grid');

  const handleSave = (event) => {
    event.preventDefault();
    if (onSave) {
      onSave({
        year,
        monthIndex,
        month,
        channel: CHANNEL,
        pages: Number(pages),
        meta: { notes },
      });
    }
    navigate('/booking-grid');
  };

  return (
    <div className="max-w-4xl">
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 mb-5 transition cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>Back to Booking grid</span>
      </button>

      <div className="bg-white rounded-2xl border border-gray-200/80 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{TITLE}</h1>
            <p className="text-sm text-gray-500 mt-1">
              {selection.channel || CHANNEL} · {month} · {pages} pages
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 bg-[#6342D8] hover:bg-[#5435C2] text-white text-[13px] font-semibold px-4 py-2 rounded-lg shadow-sm transition cursor-pointer"
          >
            <Save size={15} />
            <span>Save &amp; return</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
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
              className="w-full max-w-xs border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#6342D8]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add booking notes, supplier details, or artwork instructions..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#6342D8] resize-none"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
