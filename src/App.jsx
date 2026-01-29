import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import Sidebar from './components/Sidebar';
import MovieDetailModal from './components/MovieDetailModal';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Watched from './pages/Watched';
import WatchLater from './pages/WatchLater';
import ForYou from './pages/ForYou';
import SearchResults from './pages/SearchResults';
import './index.css';

function App() {
  return (
    <MovieProvider>
      <Router>
        <div className="min-h-screen bg-[var(--bg-primary)]">
          {/* Global Navigation */}
          <Sidebar />

          {/* Main Content - Offset for fixed header (handled by global CSS) */}
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/series" element={<Series />} />
              <Route path="/watched" element={<Watched />} />
              <Route path="/watch-later" element={<WatchLater />} />
              <Route path="/for-you" element={<ForYou />} />
              <Route path="/search" element={<SearchResults />} />
            </Routes>
          </main>

          {/* Global Modal */}
          <MovieDetailModal />
        </div>
      </Router>
    </MovieProvider>
  );
}

export default App;
