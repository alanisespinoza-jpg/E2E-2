import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Trip } from '../../../types';

interface PendingTripsPassengerProps {
  trips: Trip[];
}

export default function PendingTripsPassenger({ trips }: PendingTripsPassengerProps) {
  const navigate = useNavigate();

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-col gap-0">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold" style={{ color: '#131832' }}>Buscando conductor</h2>
          <div className="h-0.5 w-7 rounded mt-1" style={{ backgroundColor: '#56D8EC' }} />
        </div>
        <span className="text-sm font-semibold w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#DBEAFE', color: '#1E40AF' }}>
          {trips.length}
        </span>
      </div>

      {trips.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-6 gap-2">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(130, 180, 253, 0.18)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#64748B' }}>No hay viajes en espera</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {trips.map((trip) => (
            <Card
              key={trip.id}
              className="rounded-xl p-4 ring-0"
              style={{ borderColor: '#BFDBFE', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}
            >
              <div className="flex flex-col gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(130,180,253,0.18)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#56D8EC" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#56D8EC' }}>Origen</p>
                    <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.pickupAddress}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(130,180,253,0.18)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 3l7 7m0 0l7-7m-7 7v10m-4-4l4 4 4-4"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#56D8EC' }}>Destino</p>
                    <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.dropoffAddress}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs font-medium animate-pulse" style={{ color: '#1E40AF' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                  Buscando...
                </span>
                <Button
                  size="sm"
                  onClick={() => navigate(`/passenger/trip/${trip.id}`)}
                  className="rounded-full text-xs"
                  style={{ backgroundColor: '#131832', color: '#F5F7FF' }}
                >
                  Ver detalle
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Card>
  );
}
