import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  LayoutGrid,
  ListTodo,
  Calendar,
  Image as ImageIcon,
  Printer,
  Link2,
  BarChart2,
  Users,
} from 'lucide-react';

import logoImg from '../assets/images/cjm_logo.png';

const navItems = [
  { id: 'home', label: 'Home', icon: LayoutGrid, to: '/home', clickable: true },
  { id: 'plans', label: 'Plans and changes', icon: ListTodo, badge: 4, clickable: false },
  { id: 'booking-grid', label: 'Booking grid', icon: Calendar, to: '/booking-grid', clickable: true },
  { id: 'artwork', label: 'Artwork board', icon: ImageIcon, badge: 6, clickable: false },
  { id: 'print-jobs', label: 'Print jobs', icon: Printer, badge: 2, clickable: false },
  { id: 'suppliers', label: 'Suppliers', icon: Link2, clickable: false },
  { id: 'reports', label: 'Reports', icon: BarChart2, clickable: false },
];

const adminItems = [
  { id: 'printers', label: 'Printers', icon: Printer },
  { id: 'users', label: 'Users and roles', icon: Users },
];

function itemIsActive(item, pathname) {
  if (!item.to) return false;
  if (item.to === '/home') return pathname === '/home';
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

export default function Sidebar({ searchQuery = '', onSearchChange }) {
  const location = useLocation();
  const [logoError, setLogoError] = useState(false);

  return (
    <aside className="w-[240px] shrink-0 bg-white border-r border-gray-200/80 flex flex-col px-4 py-5 select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-1 mb-5">
        <div className="flex items-center gap-2">
          {!logoError ? (
            <img
              src={logoImg}
              alt="CJ marketing"
              onError={() => setLogoError(true)}
              className="h-7 w-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-2">
              <span className="bg-[#E87A3E] text-white font-extrabold text-sm px-1.5 py-0.5 rounded-[4px] tracking-tight">
                CJ
              </span>
              <span className="font-semibold text-[16px] tracking-tight text-gray-900">
                marketing
              </span>
            </div>
          )}
        </div>
        <span className="text-xs font-medium text-gray-400">Sales</span>
      </div>

      {/* Search Input */}
      <div className="mb-5">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          placeholder="Search suppliers, barcodes"
          className="w-full bg-[#F5F5F7] text-[13px] text-gray-700 placeholder-gray-400 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/20 transition"
        />
      </div>

      {/* Main Navigation */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = itemIsActive(item, location.pathname);
          const baseClasses = 'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13.5px] transition-colors';
          const stateClasses = isActive
            ? 'bg-[#F2F2F4] text-gray-900 font-semibold'
            : item.clickable
              ? 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium cursor-pointer'
              : 'text-gray-500 font-medium cursor-default';

          const content = (
            <>
              <span className="flex items-center gap-3">
                <Icon
                  size={16}
                  strokeWidth={1.8}
                  className={isActive ? 'text-[#E87A3E]' : 'text-gray-400'}
                />
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="bg-[#F2F2F4] text-gray-500 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </>
          );

          if (item.clickable) {
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`${baseClasses} ${stateClasses}`}
              >
                {content}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              disabled
              className={`${baseClasses} ${stateClasses}`}
            >
              {content}
            </button>
          );
        })}
      </nav>

      {/* Admin Section */}
      <div className="mt-7">
        <div className="px-2.5 mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
          ADMIN
        </div>
        <nav className="space-y-1">
          {adminItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                disabled
                className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13.5px] font-medium text-gray-500 cursor-default"
              >
                <Icon size={16} strokeWidth={1.8} className="text-gray-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
