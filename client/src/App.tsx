import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StatsPage from './pages/StatsPage';

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/stats/:statsCode" element={<StatsPage />} />
      </Routes>
    </div>
  );
}

export default App;
