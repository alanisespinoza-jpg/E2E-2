import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import api from '../../api/axios';
import type { Trip } from '../../types';
import TripInfo from './components/TripInfo';
import DriverInfo from './components/DriverInfo';
import RatingForm from './components/RatingForm';
import TripStatusBadge from '../Passenger/components/TripStatusBadge';

export default function TripDetailPassenger() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [ratingError, setRatingError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | null = null;

    const poll = async () => {
      try {
        const { data } = await api.get<Trip>(`/trips/${id}`);
        if (!cancelled) {
          setTrip(data);
          if (data.status === 'COMPLETED') clearInterval(interval!);
        }
      } catch {}
    };

    const fetchTrip = async () => {
      try {
        const { data } = await api.get<Trip>(`/trips/${id}`);
        if (!cancelled) {
          setTrip(data);
          if (data.status !== 'COMPLETED') {
            interval = setInterval(poll, 4000);
          }
        }
      } catch {
        if (!cancelled) navigate('/passenger');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchTrip();

    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [id]);

  const handleRate = async (rating: number, comment: string) => {
    setSubmitting(true);
    setRatingError(null);
    try {
      const { data } = await api.post<Trip>(`/trips/${id}/rate`, { rating, comment });
      setTrip(data);
    } catch (err: any) {
      setRatingError(err.response?.data?.error ?? 'Error al enviar la calificación');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#E5F7FB' }}>
        <p style={{ color: '#131832' }}>Cargando viaje...</p>
      </div>
    );
  }

  if (!trip) return null;

  const canRate = trip.status === 'COMPLETED' && trip.passengerRating === null;
  const alreadyRated = trip.status === 'COMPLETED' && trip.passengerRating !== null;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E5F7FB' }}>
      <div className="max-w-lg mx-auto px-6 py-6">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Button
            size="icon"
            onClick={() => navigate('/passenger')}
            className="w-9 h-9 rounded-full shrink-0"
            style={{ backgroundColor: '#131832' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E5F7FB" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </Button>
          <h1 className="text-lg font-bold" style={{ color: '#131832' }}>Detalle del viaje</h1>
          <div className="ml-auto"><TripStatusBadge status={trip.status} /></div>
        </div>

        <div className="flex flex-col gap-4">

          {/* Info del viaje */}
          <TripInfo trip={trip} />

          {/* Conductor */}
          <DriverInfo driver={trip.driver} />

          {/* Rating */}
          {canRate && (
            <RatingForm
              onSubmit={handleRate}
              submitting={submitting}
              error={ratingError}
            />
          )}

          {/* Ya calificado */}
          {alreadyRated && (
            <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-row items-center gap-3" style={{ border: '1px solid #E2E8F0' }}>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className="text-2xl"
                    style={{ color: s <= (trip.passengerRating ?? 0) ? '#FBBF24' : '#E2E8F0' }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: '#131832' }}>
                  Calificaste este viaje con {trip.passengerRating}/5
                </p>
                {trip.ratingComment && (
                  <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>"{trip.ratingComment}"</p>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
