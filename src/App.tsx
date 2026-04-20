import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import { Home, Map, Navigation, DoorOpen, Settings, Bell } from 'lucide-react';
import HomePage from './pages/Home';
import MapView from './pages/MapView';
import NavigationPage from './pages/Navigation';
import AlertsPage from './pages/Alerts';
import AdminDashboard from './pages/AdminDashboard';
import GatesPage from './pages/Gates';

function App() {
  return (
    <Router>
      <div className="app-header">
        <div className="brand">SmartCrowd</div>
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <span className="badge success">Live</span>
          <Link to="/alerts" style={{color: 'var(--text-main)', display: 'flex', alignItems: 'center'}}>
            <Bell size={20} />
          </Link>
        </div>
      </div>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/navigation" element={<NavigationPage />} />
          <Route path="/gates" element={<GatesPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>

      <div className="bottom-nav">
        <NavLink to="/" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
          <Home className="nav-icon" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/map" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
          <Map className="nav-icon" />
          <span>Map</span>
        </NavLink>
        <NavLink to="/navigation" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
          <Navigation className="nav-icon" />
          <span>Nav</span>
        </NavLink>
        <NavLink to="/gates" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
          <DoorOpen className="nav-icon" />
          <span>Gates</span>
        </NavLink>
        <NavLink to="/admin" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
          <Settings className="nav-icon" />
          <span>Admin</span>
        </NavLink>
      </div>
    </Router>
  );
}

export default App;
