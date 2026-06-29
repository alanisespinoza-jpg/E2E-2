import { Card } from '@/components/ui/card';
import type { User } from '../../../types';

interface AvailableDriversProps {
  drivers: User[];
}

export default function AvailableDrivers({ drivers }: AvailableDriversProps) {
  if (drivers.length === 0) {
    return (
      <Card className="rounded-2xl p-4 ring-0 text-center" style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
        <p className="text-sm" style={{ color: '#64748B' }}>
          No hay conductores disponibles en este momento
        </p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {drivers.map((driver) => (
        <Card
          key={driver.id}
          className="rounded-2xl px-4 py-3 ring-0 flex flex-row items-center gap-3 shadow-sm"
          style={{ border: '1px solid #E2E8F0' }}
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#EFF6FF' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#82B4FD" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: '#131832' }}>
              {driver.firstName} {driver.lastName}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-sm font-medium" style={{ color: '#131832' }}>
              {driver.rating > 0 ? driver.rating.toFixed(1) : '—'}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
