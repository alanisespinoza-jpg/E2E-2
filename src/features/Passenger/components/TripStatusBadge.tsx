import type { TripStatus } from '../../../types';

const STATUS_LABEL: Record<TripStatus, string> = {
  PENDING: 'Pendiente',
  IN_PROGRESS: 'En curso',
  COMPLETED: 'Completado',
};

const STATUS_STYLE: Record<TripStatus, { bg: string; color: string }> = {
  PENDING: { bg: '#FEF3C7', color: '#92400E' },
  IN_PROGRESS: { bg: '#DBEAFE', color: '#1E40AF' },
  COMPLETED: { bg: '#D1FAE5', color: '#065F46' },
};

interface TripStatusBadgeProps {
  status: TripStatus;
}

export default function TripStatusBadge({ status }: TripStatusBadgeProps) {
  const style = STATUS_STYLE[status];
  return (
    <span
      className="text-xs font-semibold px-3 py-1 rounded-full"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
