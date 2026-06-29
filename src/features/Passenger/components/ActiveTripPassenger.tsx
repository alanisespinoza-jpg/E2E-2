import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Trip } from '../../../types';

interface ActiveTripPassengerProps {
  trip: Trip | null;
  onRequestTrip: () => void;
}

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(130, 180, 253, 0.18)' }}>
      {children}
    </div>
  );
}

export default function ActiveTripPassenger({ trip, onRequestTrip }: ActiveTripPassengerProps) {
  const navigate = useNavigate();

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-col gap-0">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold" style={{ color: '#131832' }}>Viaje en curso</h2>
          <div className="h-0.5 w-7 rounded mt-1" style={{ backgroundColor: '#82B4FD' }} />
        </div>
        {trip && (
          <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: '#82B4FD', color: '#131832' }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#131832' }} />
            EN CAMINO
          </span>
        )}
      </div>

      {!trip ? (
        <div className="flex-1 flex flex-col items-center justify-center py-6 gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(86, 216, 236, 0.18)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#56D8EC" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#64748B' }}>Sin viaje activo</p>
          <Button onClick={onRequestTrip} className="rounded-full" style={{ backgroundColor: '#131832', color: '#F5F7FF' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F5F7FF" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Pedir viaje
          </Button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 mb-5 flex-1">
            <div className="flex items-center gap-3">
              <IconCircle>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#56D8EC" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </IconCircle>
              <div>
                <p className="text-xs" style={{ color: '#56D8EC' }}>Origen</p>
                <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.pickupAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <IconCircle>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3l7 7m0 0l7-7m-7 7v10m-4-4l4 4 4-4" />
                </svg>
              </IconCircle>
              <div>
                <p className="text-xs" style={{ color: '#56D8EC' }}>Destino</p>
                <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.dropoffAddress}</p>
              </div>
            </div>
            {trip.driver && (
              <div className="flex items-center gap-3">
                <IconCircle>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </IconCircle>
                <div>
                  <p className="text-xs" style={{ color: '#56D8EC' }}>Conductor</p>
                  <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.driver.firstName} {trip.driver.lastName}</p>
                </div>
              </div>
            )}
          </div>
          <Button
            onClick={() => navigate(`/passenger/trip/${trip.id}`)}
            className="w-full rounded-full font-semibold"
            style={{ backgroundColor: '#131832', color: '#F5F7FF' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Ver detalle
          </Button>
        </>
      )}
    </Card>
  );
}
