import { useState } from 'react';
import type { Trip, TripStatus } from '../../../types';

interface TripHistoryProps {
  trips: Trip[];
}

const statusLabel: Record<TripStatus, string> = {
  PENDING: 'Pendiente',
  IN_PROGRESS: 'En curso',
  COMPLETED: 'Completado',
};

const statusStyle: Record<TripStatus, { bg: string; color: string }> = {
  PENDING: { bg: '#fef9c3', color: '#854d0e' },
  IN_PROGRESS: { bg: '#dbeafe', color: '#1e40af' },
  COMPLETED: { bg: '#D2F2CC', color: '#294F11' },
};

const filterIcons = {
  ALL: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  PENDING: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  IN_PROGRESS: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8l5 5-5 5" />
    </svg>
  ),
  COMPLETED: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
};

export default function TripHistory({ trips }: TripHistoryProps) {
  const [filter, setFilter] = useState<TripStatus | 'ALL'>('ALL');

  const filtered = filter === 'ALL' ? trips : trips.filter((t) => t.status === filter);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#294F11' }}>Historial</h2>

      <div className="flex gap-2 mb-4 flex-wrap">
        {(['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).map((s) => {
          const active = filter === s;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border transition-colors"
              style={{
                backgroundColor: active ? '#294F11' : 'transparent',
                color: active ? '#D2F2CC' : '#6C7816',
                borderColor: active ? '#294F11' : '#6C7816',
              }}
            >
              {filterIcons[s]}
              {s === 'ALL' ? 'Todos' : statusLabel[s]}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-6 gap-2">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D2F2CC' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#6C7816' }}>No hay viajes en esta categoría</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((trip) => (
            <div
              key={trip.id}
              className="flex items-center justify-between p-3 rounded-xl border"
              style={{ borderColor: '#e8f5e4' }}
            >
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <span className="text-sm font-medium truncate" style={{ color: '#294F11' }}>
                  {trip.pickupAddress}
                </span>
                <span className="text-xs truncate" style={{ color: '#6C7816' }}>
                  → {trip.dropoffAddress}
                </span>
              </div>
              <span
                className="text-xs font-medium px-2.5 py-1 rounded-full ml-3 shrink-0"
                style={statusStyle[trip.status]}
              >
                {statusLabel[trip.status]}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
