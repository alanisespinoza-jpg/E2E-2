import { Card } from '@/components/ui/card';
import type { User } from '../../../types';

interface DriverInfoProps {
  driver: User | null;
}

export default function DriverInfo({ driver }: DriverInfoProps) {
  if (!driver) {
    return (
      <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-row items-center gap-4" style={{ border: '1px solid #E2E8F0' }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 animate-pulse" style={{ backgroundColor: '#EFF6FF' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="#82B4FD" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#131832' }}>Buscando conductor...</p>
          <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>Te notificaremos cuando alguien acepte</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl p-5 shadow-sm ring-0 flex flex-row items-center gap-4" style={{ border: '1px solid #E2E8F0' }}>
      <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#EFF6FF' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" fill="#82B4FD" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-xs mb-0.5" style={{ color: '#94A3B8' }}>Tu conductor</p>
        <p className="text-sm font-bold" style={{ color: '#131832' }}>{driver.firstName} {driver.lastName}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-xs font-medium" style={{ color: '#64748B' }}>
            {driver.rating > 0 ? driver.rating.toFixed(1) : 'Sin calificaciones'}
          </span>
        </div>
      </div>
    </Card>
  );
}
