import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Hero from './components/Hero'; // Assuming Hero is part of Home or a separate page
import Destination from './pages/Destination';
import BookNow from './pages/bookNow';
// Import other pages as needed, for now assuming Home component handles the main landing content
// or we construct a specific Home page layout here.

import Contact from './pages/Contact';
import About from './pages/About';

// Temporary Home Component to clean up structure if Home.jsx isn't fully self-contained
const HomePage = () => (
  <>
    <Hero />
    <Home />
  </>
);

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<Destination />} />
          <Route path="/book" element={<BookNow />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
