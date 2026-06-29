import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import api from '../../api/axios';
import type { User, Trip } from '../../types';
import AvailableDrivers from './components/AvailableDrivers';
import TripForm from './components/TripForm';

export default function RequestTrip() {
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const { data } = await api.get<User[]>('/drivers/available');
        setDrivers(data);
      } catch {
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchDrivers();
  }, []);

  const handleSubmit = async (pickupAddress: string, dropoffAddress: string) => {
    setSubmitting(true);
    setError(null);
    try {
      const { data } = await api.post<Trip>('/trips', { pickupAddress, dropoffAddress });
      navigate(`/passenger/trip/${data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.error ?? 'Error al crear el viaje');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#E5F7FB' }}>
        <p style={{ color: '#131832' }}>Cargando conductores...</p>
      </div>
    );
  }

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
          <h1 className="text-lg font-bold" style={{ color: '#131832' }}>Pedir viaje</h1>
        </div>

        {/* Conductores */}
        <div className="mb-6">
          <p className="text-sm font-semibold mb-3" style={{ color: '#131832' }}>
            Conductores disponibles ({drivers.length})
          </p>
          <AvailableDrivers drivers={drivers} />
        </div>

        {/* Formulario */}
        <TripForm onSubmit={handleSubmit} submitting={submitting} error={error} />
      </div>
    </div>
  );
}
