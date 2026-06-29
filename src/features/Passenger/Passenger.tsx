import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import type { User, Trip } from '../../types';
import PassengerHeader from './components/PassengerHeader';
import ActiveTripPassenger from './components/ActiveTripPassenger';
import PendingTripsPassenger from './components/PendingTripsPassenger';
import TripList, { type Filter } from './components/TripList';

export default function Passenger() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, tripsRes] = await Promise.all([
          api.get<User>('/users/me'),
          api.get<Trip[]>('/trips'),
        ]);
        setUser(meRes.data);
        setTrips(tripsRes.data);
      } catch {
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#E5F7FB' }}>
        <p style={{ color: '#131832' }}>Cargando...</p>
      </div>
    );
  }

  const activeTrip = trips.find((t) => t.status === 'IN_PROGRESS') ?? null;
  const pendingTrips = trips.filter((t) => t.status === 'PENDING');
  const historyTrips = trips;

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: '#E5F7FB' }}>
      <div className="flex-1 flex flex-col overflow-hidden">

        {user && (
          <PassengerHeader
            user={user}
            onLogout={handleLogout}
            onRequestTrip={() => navigate('/passenger/request-trip')}
          />
        )}

        <main className="flex-1 overflow-auto p-6">
          <div className={`grid gap-5 mb-5 ${activeTrip ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {activeTrip && (
              <ActiveTripPassenger
                trip={activeTrip}
                onRequestTrip={() => navigate('/passenger/request-trip')}
              />
            )}
            <PendingTripsPassenger trips={pendingTrips} />
          </div>
          <TripList
            trips={historyTrips}
            filter={filter}
            onFilterChange={setFilter}
          />
        </main>

      </div>
    </div>
  );
}
