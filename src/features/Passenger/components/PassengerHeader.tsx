import { Button } from '@/components/ui/button';
import type { User } from '../../../types';

interface PassengerHeaderProps {
  user: User;
  onLogout: () => void;
  onRequestTrip: () => void;
}

export default function PassengerHeader({ user, onLogout, onRequestTrip }: PassengerHeaderProps) {
  return (
    <header className="px-6 py-4 flex items-center justify-between shrink-0" style={{ backgroundColor: '#131832' }}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(130,180,253,0.2)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="#82B4FD" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#82B4FD" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="text-xs" style={{ color: '#56D8EC' }}>Bienvenido</p>
          <p className="text-base font-semibold" style={{ color: '#F5F7FF' }}>{user.firstName} {user.lastName}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button
          onClick={onRequestTrip}
          className="rounded-full font-semibold"
          style={{ backgroundColor: '#82B4FD', color: '#131832' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#131832" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Pedir viaje
        </Button>
        <Button
          onClick={onLogout}
          variant="outline"
          className="rounded-full"
          style={{ borderColor: '#82B4FD', color: '#82B4FD', backgroundColor: 'transparent' }}
        >
          Cerrar sesión
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#82B4FD" strokeWidth="2" strokeLinecap="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
        </Button>
      </div>
    </header>
  );
}
