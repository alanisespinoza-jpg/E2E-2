import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import type { Trip } from '../../types';
import TripInfo from './components/TripInfo';
import CompleteButton from './components/CompleteButton';
import TripSummary from './components/TripSummary';

export default function TripDetailDriver() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const { data } = await api.get<Trip>(`/trips/${id}`);
        setTrip(data);
        if (data.status === 'COMPLETED') setCompleted(true);
      } catch {
        navigate('/driver');
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  const handleComplete = async () => {
    setCompleting(true);
    try {
      const { data } = await api.patch<Trip>(`/trips/${id}/complete`);
      setTrip(data);
      setCompleted(true);
    } catch (err: any) {
      alert(err.response?.data?.error ?? 'Error al completar el viaje');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#f0faf0' }}>
        <p style={{ color: '#294F11' }}>Cargando...</p>
      </div>
    );
  }

  if (!trip) return null;

  return (
    <div className="min-h-screen px-4 py-6" style={{ backgroundColor: '#f0faf0' }}>
      <div className="max-w-md mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate('/driver')}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
            style={{ backgroundColor: '#294F11' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2F2CC" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </button>
          <h1 className="text-lg font-bold" style={{ color: '#294F11' }}>Detalle del viaje</h1>
          <span
            className="ml-auto text-xs font-medium px-3 py-1 rounded-full"
            style={{
              backgroundColor: completed ? '#D2F2CC' : '#dbeafe',
              color: completed ? '#294F11' : '#1e40af',
            }}
          >
            {completed ? 'COMPLETADO' : 'EN CURSO'}
          </span>
        </div>

        {completed ? (
          <TripSummary trip={trip} />
        ) : (
          <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-6">
            <TripInfo trip={trip} />
            <div className="border-t" style={{ borderColor: '#D2F2CC' }} />
            <CompleteButton onComplete={handleComplete} loading={completing} />
          </div>
        )}
      </div>
    </div>
  );
}
