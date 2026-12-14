export const CHANNELS = [
  { id: 'all', name: 'All channels', dotColor: null },
  { id: 'buyers-choice', name: "Buyer's Choice", dotColor: 'bg-orange-400' },
  { id: 'the-script', name: 'TheScript', dotColor: 'bg-indigo-600' },
  { id: 'pharmacy-pulse', name: 'Pharmacy Pulse', dotColor: 'bg-rose-400' },
  { id: 'tlc-in-store', name: 'TLC in store', dotColor: 'bg-emerald-500' },
];

export const CHANNEL_DOT_MAP = {
  "Buyer's Choice": 'bg-orange-400',
  "Buyers Choice": 'bg-orange-400',
  "TheScript": 'bg-indigo-600',
  "Pharmacy Pulse": 'bg-rose-400',
  "TLC in store": 'bg-emerald-500',
  "The Local Choice": 'bg-emerald-500',
};

export const INITIAL_BOOKINGS = {
  2026: [
    {
      month: 'Jan 2026',
      subtitle: 'Jan 2026 magazine',
      allocations: [
        { id: 'jan-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 16 },
        { id: 'jan-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Feb 2026',
      subtitle: 'Feb 2026 magazines',
      allocations: [
        { id: 'feb-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 20 },
        { id: 'feb-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
        { id: 'feb-3', channel: 'Pharmacy Pulse', filterKey: 'Pharmacy Pulse', pages: 4 },
      ],
    },
    {
      month: 'Mar 2026',
      subtitle: 'Mar 2026 magazine',
      allocations: [
        { id: 'mar-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 12 },
        { id: 'mar-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Apr 2026',
      subtitle: 'Apr 2026 magazine',
      allocations: [
        { id: 'apr-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 24 },
        { id: 'apr-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'May 2026',
      subtitle: 'May 2026 magazines',
      allocations: [
        { id: 'may-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 16 },
        { id: 'may-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
        { id: 'may-3', channel: 'Pharmacy Pulse', filterKey: 'Pharmacy Pulse', pages: 2 },
      ],
    },
    {
      month: 'Jun 2026',
      subtitle: 'Jun 2026 magazine',
      allocations: [
        { id: 'jun-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 20 },
        { id: 'jun-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Jul 2026',
      subtitle: 'Jul 2026 magazine',
      allocations: [
        { id: 'jul-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 12 },
        { id: 'jul-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Aug 2026',
      subtitle: 'Aug 2026 magazine',
      allocations: [
        { id: 'aug-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 24 },
        { id: 'aug-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Sep 2026',
      subtitle: 'Sep 2026 magazines',
      allocations: [
        { id: 'sep-1', channel: 'Buyers Choice', filterKey: "Buyer's Choice", pages: 16 },
        { id: 'sep-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
        { id: 'sep-3', channel: 'Pharmacy Pulse', filterKey: 'Pharmacy Pulse', pages: 4 },
      ],
    },
    {
      month: 'Oct 2026',
      subtitle: 'Oct 2026 magazine',
      allocations: [
        { id: 'oct-1', channel: 'Buyers Choice', filterKey: "Buyer's Choice", pages: 20 },
        { id: 'oct-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
      ],
    },
    {
      month: 'Nov 2026',
      subtitle: 'Nov 2026 magazines',
      allocations: [
        { id: 'nov-1', channel: 'Buyers Choice', filterKey: "Buyer's Choice", pages: 16 },
        { id: 'nov-2', channel: 'TheScript', filterKey: 'TheScript', pages: 52 },
        { id: 'nov-3', channel: 'The Local Choice', filterKey: 'TLC in store', pages: 4 },
      ],
    },
    {
      month: 'Dec 2026',
      subtitle: 'Dec 2026 magazine',
      allocations: [],
    },
  ],
  2025: [
    { month: 'Jan 2025', subtitle: 'Jan 2025 magazine', allocations: [{ id: '25-1', channel: "Buyer's Choice", filterKey: "Buyer's Choice", pages: 16 }] },
    { month: 'Feb 2025', subtitle: 'Feb 2025 magazine', allocations: [{ id: '25-2', channel: 'TheScript', filterKey: 'TheScript', pages: 48 }] },
    { month: 'Mar 2025', subtitle: 'Mar 2025 magazine', allocations: [] },
    { month: 'Apr 2025', subtitle: 'Apr 2025 magazine', allocations: [] },
    { month: 'May 2025', subtitle: 'May 2025 magazine', allocations: [] },
    { month: 'Jun 2025', subtitle: 'Jun 2025 magazine', allocations: [] },
    { month: 'Jul 2025', subtitle: 'Jul 2025 magazine', allocations: [] },
    { month: 'Aug 2025', subtitle: 'Aug 2025 magazine', allocations: [] },
    { month: 'Sep 2025', subtitle: 'Sep 2025 magazine', allocations: [] },
    { month: 'Oct 2025', subtitle: 'Oct 2025 magazine', allocations: [] },
    { month: 'Nov 2025', subtitle: 'Nov 2025 magazine', allocations: [] },
    { month: 'Dec 2025', subtitle: 'Dec 2025 magazine', allocations: [] },
  ],
  2027: Array.from({ length: 12 }, (_, i) => {
    const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      month: `${names[i]} 2027`,
      subtitle: `${names[i]} 2027 magazine`,
      allocations: [],
    };
  }),
};