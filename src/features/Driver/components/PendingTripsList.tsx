import type { Trip } from '../../../types';
import PendingTripCard from './PendingTripCard';

interface PendingTripsListProps {
  trips: Trip[];
  onAccept: (id: number) => void;
  acceptingId: number | null;
}

export default function PendingTripsList({ trips, onAccept, acceptingId }: PendingTripsListProps) {
  return (
    <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold" style={{ color: '#294F11' }}>Viajes disponibles</h2>
        <span
          className="text-sm font-semibold w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: '#D2F2CC', color: '#294F11' }}
        >
          {trips.length}
        </span>
      </div>

      {trips.length === 0 ? (
        <div className="flex flex-col items-center py-6 gap-2">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D2F2CC' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#6C7816' }}>No hay viajes pendientes por ahora</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {trips.map((trip) => (
            <PendingTripCard
              key={trip.id}
              trip={trip}
              onAccept={onAccept}
              loading={acceptingId === trip.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
