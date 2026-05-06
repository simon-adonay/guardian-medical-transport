import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Trips from './pages/Trips';
import Drivers from './pages/Drivers';
import Fleet from './pages/Fleet';
import Tracking from './pages/Tracking';
import Schedule from './pages/Schedule';
import Brokers from './pages/Brokers';
import Billing from './pages/Billing';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/brokers" element={<Brokers />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
