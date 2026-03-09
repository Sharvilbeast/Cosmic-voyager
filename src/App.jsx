import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import PlanetsPage from './pages/PlanetsPage';
import GalaxyMapPage from './pages/GalaxyMapPage';
import TimelinePage from './pages/TimelinePage';
import AsteroidFieldPage from './pages/AsteroidFieldPage';
import MissionControlPage from './pages/MissionControlPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/planets" element={<PlanetsPage />} />
        <Route path="/galaxy-map" element={<GalaxyMapPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/asteroid-field" element={<AsteroidFieldPage />} />
        <Route path="/mission" element={<MissionControlPage />} />
      </Routes>
    </div>
  );
}

export default App;

