import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import TripStatusBadge from './TripStatusBadge';
import type { Trip, TripStatus } from '../../../types';

export type Filter = TripStatus | 'ALL';

const statusLabel: Record<TripStatus, string> = {
  PENDING: 'Pendiente',
  IN_PROGRESS: 'En curso',
  COMPLETED: 'Completado',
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

interface TripListProps {
  trips: Trip[];
  filter: Filter;
  onFilterChange: (f: Filter) => void;
}

export default function TripList({ trips, filter, onFilterChange }: TripListProps) {
  const navigate = useNavigate();
  const filtered = filter === 'ALL' ? trips : trips.filter((t) => t.status === filter);

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 gap-0">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#131832' }}>Historial</h2>

      <div className="flex gap-2 mb-4 flex-wrap">
        {(['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).map((s) => {
          const active = filter === s;
          return (
            <Button
              key={s}
              variant="outline"
              size="sm"
              onClick={() => onFilterChange(s)}
              className="rounded-full flex items-center gap-1.5 text-xs"
              style={{
                backgroundColor: active ? '#131832' : 'transparent',
                color: active ? '#82B4FD' : '#64748B',
                borderColor: active ? '#131832' : 'rgba(130, 180, 253, 0.4)',
              }}
            >
              {filterIcons[s]}
              {s === 'ALL' ? 'Todos' : statusLabel[s]}
            </Button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-6 gap-2">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(130, 180, 253, 0.18)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#64748B' }}>No hay viajes en esta categoría</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((trip) => (
            <Card
              key={trip.id}
              className="rounded-xl p-3 ring-0 cursor-pointer hover:shadow-sm transition-shadow"
              style={{ border: '1px solid #BFDBFE', backgroundColor: '#EFF6FF' }}
              onClick={() => navigate(`/passenger/trip/${trip.id}`)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(130,180,253,0.18)' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#56D8EC" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: '#56D8EC' }}>Origen</p>
                      <p className="text-sm font-medium truncate" style={{ color: '#131832' }}>{trip.pickupAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(130,180,253,0.18)' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 3l7 7m0 0l7-7m-7 7v10m-4-4l4 4 4-4"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: '#56D8EC' }}>Destino</p>
                      <p className="text-sm truncate" style={{ color: '#64748B' }}>{trip.dropoffAddress}</p>
                    </div>
                  </div>
                </div>
                <TripStatusBadge status={trip.status} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </Card>
  );
}
