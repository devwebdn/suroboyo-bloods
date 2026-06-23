import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { Toaster } from './components/ui/sonner';
import HomePage from './components/HomePage';
import BloodStockSearch from './components/BloodStockSearch';
import AddBloodStock from './components/AddBloodStock';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Events from './components/Events';
import Information from './components/Information';
import Navigation from './components/Navigation';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<BloodStockSearch />} />
          <Route path="/add-stock" element={<AddBloodStock />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/info" element={<Information />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}
