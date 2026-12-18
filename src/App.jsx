import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailsPage from './pages/EventDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ minHeight: '60vh' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route
            path="/contact"
            element={<h1 className="container" style={{ paddingTop: '2rem' }}>Contact Page (coming next)</h1>}
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;