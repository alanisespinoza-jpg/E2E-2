import { useNavigate } from 'react-router-dom';
import type { Trip } from '../../../types';

interface TripSummaryProps {
  trip: Trip;
}

export default function TripSummary({ trip }: TripSummaryProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center text-center gap-6">
      <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D2F2CC' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#294F11" strokeWidth="2" strokeLinecap="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-1" style={{ color: '#294F11' }}>¡Viaje completado!</h2>
        <p className="text-sm" style={{ color: '#6C7816' }}>El viaje ha sido finalizado correctamente</p>
      </div>

      <div className="w-full rounded-2xl p-5 flex flex-col gap-3 text-left" style={{ backgroundColor: '#fff', border: '1px solid #D2F2CC' }}>
        <div>
          <p className="text-xs mb-0.5" style={{ color: '#6C7816' }}>Origen</p>
          <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.pickupAddress}</p>
        </div>
        <div className="border-t" style={{ borderColor: '#D2F2CC' }} />
        <div>
          <p className="text-xs mb-0.5" style={{ color: '#6C7816' }}>Destino</p>
          <p className="text-sm font-semibold" style={{ color: '#294F11' }}>{trip.dropoffAddress}</p>
        </div>
        <div className="border-t" style={{ borderColor: '#D2F2CC' }} />
        <div>
          <p className="text-xs mb-0.5" style={{ color: '#6C7816' }}>Pasajero</p>
          <p className="text-sm font-semibold" style={{ color: '#294F11' }}>
            {trip.passenger.firstName} {trip.passenger.lastName}
          </p>
        </div>
        {trip.completedAt && (
          <>
            <div className="border-t" style={{ borderColor: '#D2F2CC' }} />
            <div>
              <p className="text-xs mb-0.5" style={{ color: '#6C7816' }}>Completado el</p>
              <p className="text-sm font-semibold" style={{ color: '#294F11' }}>
                {new Date(trip.completedAt).toLocaleString('es-PE')}
              </p>
            </div>
          </>
        )}
      </div>

      <button
        onClick={() => navigate('/driver')}
        className="w-full py-3 rounded-full text-sm font-semibold border transition-opacity hover:opacity-80"
        style={{ borderColor: '#294F11', color: '#294F11', backgroundColor: 'transparent' }}
      >
        Volver al dashboard
      </button>
    </div>
  );
}
