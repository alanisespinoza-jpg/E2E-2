import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './features/Register/Register';
import Login from './features/Login/Login';
import Passenger from './features/Passenger/Passenger';
import RequestTrip from './features/RequestTrip/RequestTrip';
import TripDetailPassenger from './features/TripDetailPassenger/TripDetailPassenger';
import Driver from './features/Driver/Driver';
import TripDetailDriver from './features/TripDetailDriver/TripDetailDriver';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/passenger" element={<Passenger />} />
        <Route path="/passenger/request-trip" element={<RequestTrip />} />
        <Route path="/passenger/trip/:id" element={<TripDetailPassenger />} />
        <Route path="/driver" element={<Driver />} />
        <Route path="/driver/trip/:id" element={<TripDetailDriver />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
