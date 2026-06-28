import type { Trip } from '../../../types';

interface PendingTripCardProps {
  trip: Trip;
  onAccept: (id: number) => void;
  loading: boolean;
}

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#D2F2CC' }}>
      {children}
    </div>
  );
}

export default function PendingTripCard({ trip, onAccept, loading }: PendingTripCardProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border" style={{ borderColor: '#e8f5e4' }}>
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex items-center gap-3">
          <IconCircle>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </IconCircle>
          <div>
            <p className="text-xs" style={{ color: '#6C7816' }}>Origen</p>
            <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.pickupAddress}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <IconCircle>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
              <path d="M3 3l7 7m0 0l7-7m-7 7v10m-4-4l4 4 4-4" />
            </svg>
          </IconCircle>
          <div>
            <p className="text-xs" style={{ color: '#6C7816' }}>Destino</p>
            <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.dropoffAddress}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <IconCircle>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </IconCircle>
          <div>
            <p className="text-xs" style={{ color: '#6C7816' }}>Pasajero</p>
            <p className="text-sm font-semibold" style={{ color: '#294F11' }}>
              {trip.passenger.firstName} {trip.passenger.lastName}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => onAccept(trip.id)}
        disabled={loading}
        className="w-full py-2.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
        style={{ backgroundColor: '#294F11', color: '#D2F2CC' }}
      >
        {loading ? 'Aceptando...' : 'Aceptar viaje'}
      </button>
    </div>
  );
}
