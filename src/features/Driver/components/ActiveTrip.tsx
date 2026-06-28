import { useNavigate } from 'react-router-dom';
import type { Trip } from '../../../types';

interface ActiveTripProps {
  trip: Trip | null;
}

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#D2F2CC' }}>
      {children}
    </div>
  );
}

export default function ActiveTrip({ trip }: ActiveTripProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold" style={{ color: '#294F11' }}>Viaje en curso</h2>
          <div className="h-0.5 w-7 rounded mt-1" style={{ backgroundColor: '#294F11' }} />
        </div>
        {trip && (
          <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: '#D2F2CC', color: '#294F11' }}>
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            EN CAMINO
          </span>
        )}
      </div>

      {!trip ? (
        <div className="flex-1 flex flex-col items-center justify-center py-6 gap-2">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D2F2CC' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="1.5" strokeLinecap="round">
              <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8l5 5-5 5"/>
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#6C7816' }}>Sin viaje activo</p>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 mb-5 flex-1">
            <div className="flex items-center gap-3">
              <IconCircle>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                </svg>
              </IconCircle>
              <div>
                <p className="text-xs" style={{ color: '#6C7816' }}>Origen</p>
                <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.pickupAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <IconCircle>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3l7 7m0 0l7-7m-7 7v10m-4-4l4 4 4-4"/>
                </svg>
              </IconCircle>
              <div>
                <p className="text-xs" style={{ color: '#6C7816' }}>Destino</p>
                <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.dropoffAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <IconCircle>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
              </IconCircle>
              <div>
                <p className="text-xs" style={{ color: '#6C7816' }}>Pasajero</p>
                <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.passenger.firstName} {trip.passenger.lastName}</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate(`/driver/trip/${trip.id}`)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#294F11', color: '#D2F2CC' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2F2CC" strokeWidth="2" strokeLinecap="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            Completar viaje
          </button>
        </>
      )}
    </div>
  );
}
