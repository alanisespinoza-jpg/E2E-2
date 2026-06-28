import type { User } from '../../../types';

interface DriverHeaderProps {
  user: User;
  onLogout: () => void;
}

export default function DriverHeader({ user, onLogout }: DriverHeaderProps) {
  return (
    <div
      className="relative rounded-2xl px-5 py-6 mb-5 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #294F11 0%, #3a6b18 60%, #4a8020 100%)' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
            style={{ backgroundColor: 'rgba(210,242,204,0.2)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#D2F2CC" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#D2F2CC" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs mb-0.5" style={{ color: '#6C7816' }}>Bienvenido</p>
          <h1 className="text-2xl font-bold" style={{ color: '#D2F2CC' }}>
            {user.firstName} {user.lastName}
          </h1>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm" style={{ color: '#D2F2CC' }}>
              {user.rating > 0 ? user.rating.toFixed(1) : 'Sin calificaciones'}
            </span>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full border transition-colors mt-1"
          style={{ borderColor: '#D2F2CC', color: '#D2F2CC' }}
        >
          Cerrar sesión
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2F2CC" strokeWidth="2" strokeLinecap="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
        </button>
      </div>
    </div>
  );
}
