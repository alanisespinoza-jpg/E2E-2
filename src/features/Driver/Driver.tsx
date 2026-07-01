import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import type { User, Trip } from '../../types';
import ActiveTrip from './components/ActiveTrip';
import PendingTripsList from './components/PendingTripsList';
import TripHistory from './components/TripHistory';


export default function Driver() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [pendingTrips, setPendingTrips] = useState<Trip[]>([]);
  const [myTrips, setMyTrips] = useState<Trip[]>([]);
  const [acceptingId, setAcceptingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
const fetchData = async () => {
    try {
      const [meRes, pendingRes, myRes] = await Promise.all([
        api.get<User>('/users/me'),
        api.get<Trip[]>('/trips/pending'),
        api.get<Trip[]>('/trips/my'),
      ]);
      setUser(meRes.data);
      setPendingTrips(pendingRes.data);
      setMyTrips(myRes.data);
    } catch {
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async (tripId: number) => {
    setAcceptingId(tripId);
    try {
      await api.patch(`/trips/${tripId}/accept`);
      await fetchData();
    } catch (err: any) {
      alert(err.response?.data?.error ?? 'Error al aceptar el viaje');
    } finally {
      setAcceptingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#f0faf0' }}>
        <p style={{ color: '#294F11' }}>Cargando...</p>
      </div>
    );
  }

  const activeTrip = myTrips.find((t) => t.status === 'IN_PROGRESS') ?? null;
  const historyTrips = myTrips.filter((t) => t.status !== 'IN_PROGRESS');

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: '#f0faf0' }}>
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="px-6 py-4 flex items-center justify-between shrink-0" style={{ backgroundColor: '#294F11' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(210,242,204,0.2)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="#D2F2CC"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#D2F2CC" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <div>
              <p className="text-xs" style={{ color: '#6C7816' }}>Bienvenido</p>
              <p className="text-base font-semibold" style={{ color: '#D2F2CC' }}>{user?.firstName} {user?.lastName}</p>
            </div>
            <div className="flex items-center gap-1 ml-2 px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(210,242,204,0.15)' }}>
              <span className="text-yellow-400 text-sm">★</span>
              <span className="text-sm" style={{ color: '#D2F2CC' }}>{user && user.rating > 0 ? user.rating.toFixed(1) : 'Sin calificaciones'}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-full border transition-opacity hover:opacity-80"
            style={{ borderColor: '#D2F2CC', color: '#D2F2CC' }}
          >
            Cerrar sesión
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D2F2CC" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-2 gap-5 mb-5">
            <ActiveTrip trip={activeTrip} />
            <PendingTripsList trips={pendingTrips} onAccept={handleAccept} acceptingId={acceptingId} />
          </div>
          <TripHistory trips={historyTrips} />
        </main>
      </div>
    </div>
  );
}
