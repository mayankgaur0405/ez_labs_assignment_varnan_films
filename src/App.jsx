import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FilmProduction from './pages/FilmProduction';
import Branding from './pages/Branding';
import ArtCuration from './pages/ArtCuration';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/film-production" element={<FilmProduction />} />
        <Route path="/branding" element={<Branding />} />
        <Route path="/art-curation" element={<ArtCuration />} />
      </Routes>
    </Router>
  );
}

export default App;
