'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchStore } from '@/store/useSearchStore';

export default function SearchForm() {
  const setFilters = useSearchStore(state => state.setFilters);
  const initialFilters = useSearchStore(state => state.filters);

  const [locationQuery, setLocationQuery] = useState(initialFilters.locationQuery);
  const [checkIn, setCheckIn] = useState(initialFilters.checkIn || '');
  const [checkOut, setCheckOut] = useState(initialFilters.checkOut || '');

  // Guest States
  const [adults, setAdults] = useState(initialFilters.adults || 2);
  const [children, setChildren] = useState(initialFilters.children || 0);
  const [isGuestMenuOpen, setIsGuestMenuOpen] = useState(false);

  const guestMenuRef = useRef<HTMLDivElement>(null);

  // Close guest menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (guestMenuRef.current && !guestMenuRef.current.contains(event.target as Node)) {
        setIsGuestMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({
      locationQuery,
      checkIn: checkIn || null,
      checkOut: checkOut || null,
      adults,
      children
    });
    setIsGuestMenuOpen(false);
  };

  return (
    <form onSubmit={handleSearch} className="bg-white p-2 sm:p-4 rounded-xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-3 items-end w-full relative z-30">

      {/* Location */}
      <div className="w-full md:flex-1 md:min-w-[220px]">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1 px-1">Location</label>
        <input
          type="text"
          value={locationQuery}
          onChange={(e) => setLocationQuery(e.target.value)}
          placeholder="Where are you going?"
          className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white block w-full p-3 transition-colors outline-none font-medium placeholder:font-normal"
        />
      </div>

      {/* Dates */}
      <div className="w-full md:w-auto flex gap-3">
        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1 px-1">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white block w-full p-3 transition-colors outline-none font-medium min-w-[130px]"
          />
        </div>

        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1 px-1">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || new Date().toISOString().split('T')[0]}
            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white block w-full p-3 transition-colors outline-none font-medium min-w-[130px]"
          />
        </div>
      </div>

      {/* Guests Dropdown */}
      <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 items-end" ref={guestMenuRef}>
        <div className="w-full sm:w-auto relative">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1 px-1">Guests</label>
          <button
            type="button"
            onClick={() => setIsGuestMenuOpen(!isGuestMenuOpen)}
            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white block w-full sm:w-[180px] p-3 text-left transition-colors outline-none font-medium flex justify-between items-center"
          >
            <span className="truncate">{adults} Guests, {children} Children</span>
            <svg className={`w-4 h-4 text-gray-500 transition-transform ${isGuestMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>

          {/* Popover Menu */}
          {isGuestMenuOpen && (
            <div className="absolute top-full left-0 sm:right-0 sm:left-auto mt-2 w-full sm:w-[280px] bg-white rounded-xl shadow-2xl border border-gray-100 p-4 z-50">

              {/* Adults Row */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-bold text-gray-900">Adults</h4>
                  <p className="text-xs text-gray-500">Ages 18 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-gray-400 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={adults <= 1}
                  >
                    -
                  </button>
                  <span className="w-4 text-center font-bold">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(adults + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-gray-400 focus:outline-none"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Children Row */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">Children</h4>
                  <p className="text-xs text-gray-500">Ages 0-17</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-gray-400 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={children <= 0}
                  >
                    -
                  </button>
                  <span className="w-4 text-center font-bold">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(children + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-gray-400 focus:outline-none"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg h-[46px] font-bold tracking-wide transition-all shadow-md hover:shadow-lg focus:ring-4 focus:ring-blue-200 outline-none">
          Search
        </button>
      </div>
    </form>
  );
}