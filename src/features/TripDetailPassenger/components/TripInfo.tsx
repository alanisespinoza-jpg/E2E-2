import { Card } from '@/components/ui/card';
import type { Trip } from '../../../types';

interface TripInfoProps {
  trip: Trip;
}

export default function TripInfo({ trip }: TripInfoProps) {
  const fmt = (iso: string | null) =>
    iso
      ? new Date(iso).toLocaleString('es-PE', {
          day: '2-digit', month: 'short', year: 'numeric',
          hour: '2-digit', minute: '2-digit',
        })
      : '—';

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-col gap-4" style={{ border: '1px solid #E2E8F0' }}>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#EFF6FF' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#56D8EC' }} />
        </div>
        <div>
          <p className="text-xs mb-0.5" style={{ color: '#94A3B8' }}>Origen</p>
          <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.pickupAddress}</p>
        </div>
      </div>

      <div className="ml-4 border-l-2 border-dashed h-4" style={{ borderColor: '#E2E8F0' }} />

      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#EFF6FF' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#82B4FD' }} />
        </div>
        <div>
          <p className="text-xs mb-0.5" style={{ color: '#94A3B8' }}>Destino</p>
          <p className="text-sm font-semibold" style={{ color: '#131832' }}>{trip.dropoffAddress}</p>
        </div>
      </div>

      <div className="border-t pt-4 flex flex-col gap-2" style={{ borderColor: '#E2E8F0' }}>
        <div className="flex justify-between">
          <p className="text-xs" style={{ color: '#94A3B8' }}>Solicitado</p>
          <p className="text-xs font-medium" style={{ color: '#131832' }}>{fmt(trip.requestedAt)}</p>
        </div>
        {trip.acceptedAt && (
          <div className="flex justify-between">
            <p className="text-xs" style={{ color: '#94A3B8' }}>Aceptado</p>
            <p className="text-xs font-medium" style={{ color: '#131832' }}>{fmt(trip.acceptedAt)}</p>
          </div>
        )}
        {trip.completedAt && (
          <div className="flex justify-between">
            <p className="text-xs" style={{ color: '#94A3B8' }}>Completado</p>
            <p className="text-xs font-medium" style={{ color: '#131832' }}>{fmt(trip.completedAt)}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
