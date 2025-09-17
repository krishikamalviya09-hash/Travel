import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

import Home from '../components/Home';
import About from '../pages/About';
import Destinations from '../pages/Destination';
import Contact from '../pages/Contact';
import heroImage from '../assets/travel-world.png';
import logo from '../assets/travel2.png';
import { useState } from 'react';
import BookNow from '../pages/bookNow';

// Premium Theme Colors & Fonts
const premiumTheme = {
  primaryBg: 'bg-white',
  button: 'bg-gradient-to-r from-[#1363DF] to-[#2155CD]',
  linkActive: 'text-[#1363DF] underline underline-blue-5',
  linkHover: 'hover:text-[#1363DF] transition-colors',
  cardBg: 'bg-white bg-opacity-95',
  shadow: 'shadow-2xl',
};

function Hero() {
  const[isOpen,setIsOpen] = useState();
  return (
    <Router>
      {/* /* Navigation Bar */ }
        <header className={`${premiumTheme.primaryBg} text-white shadow-2xl p-8 flex justify-between items-center sticky top-0 z-50 backdrop-blur-sm bg-opacity-95 border-b border-blue-500/30`}
          style={{ 
            fontFamily: 'Poppins, Segoe UI, Arial, sans-serif',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
          }}>
          <motion.div 
            initial={{ scale: 0.8 }} 
            animate={{ scale: 1 }} 
            transition={{ duration: 1 }} 
            className="text-4xl font-black tracking-wider">
            <div className="flex items-center space-x-4">
          <img 
            src={logo} 
            alt="TravelPro Logo" 
            className=" object-contain hover:scale-110 transition-transform duration-300" 
            style={{ width: '48px', height: '48px' }}
           
          />
          <span className="text-4xl font-bold tracking-wide text-[#1363DF]">TravelPro</span>
            </div>
          </motion.div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-black"
          >
            {isOpen ? (
          <svg className="ml-25 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
            ) : (
          <svg className="ml-25 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
            )}
          </button>

          {/* /* /* Desktop and Mobile Menu */  }
                <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent p-4 md:p-0 mt-2 md:mt-0 md:items-center space-y-4 md:space-y-0 md:space-x-14`}>
                <nav className="space-y-4 md:space-y-0 md:space-x-14 text-2xl text-black font-bold flex flex-col md:flex-row">
                <NavLink to="/" className={({ isActive }) => `${isActive ? premiumTheme.linkActive : premiumTheme.linkHover} tracking-wide transition-all duration-300`}>
                Home
                </NavLink>
                <NavLink to="/destinations" className={({ isActive }) => `${isActive ? premiumTheme.linkActive : premiumTheme.linkHover} tracking-wide transition-all duration-300`}>
                Destinations
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => `${isActive ? premiumTheme.linkActive : premiumTheme.linkHover} tracking-wide transition-all duration-300`}>
                About
                </NavLink>
                <NavLink to="/contact" className={({ isActive }) => `${isActive ? premiumTheme.linkActive : premiumTheme.linkHover} tracking-wide transition-all duration-300`}>
                Contact
                </NavLink>
                </nav>

                <NavLink to="/bookNow">
                  <button 
                  className={`${premiumTheme.button} px-8 py-3 rounded-full font-bold text-white transform hover:scale-105 transition-all duration-300`}
                  style={{ boxShadow: '0 10px 20px rgba(19, 99, 223, 0.2)' }}
                  >
                  Book Now
                  </button>
                </NavLink>
                </div>
              </header>

              {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[90vh] overflow-hidden flex items-center justify-center"
      >
        {/* Hero Image */}
        <img
          src={heroImage}
          alt="Hero Background"
          className="absolute inset-0 w-full h-full "
        />


        {/* Centered Card */}
        <div className={`relative z-20 max-w-7xl mx-auto ${premiumTheme.cardBg} p-12 rounded-3xl ${premiumTheme.shadow} flex flex-col items-center gap-8`} style={{ backdropFilter: 'blur(6px)' }}>
          <h1 className="text-5xl font-black text-gray-900 mb-2 text-center tracking-tight leading-tight drop-shadow-lg">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1363DF] to-[#5409DA]">Adventure</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6 text-center max-w-xl">
            Premium travel experiences, handpicked destinations, and seamless booking. Start your journey with us.
          </p>
          <div className="flex flex-col md:flex-row gap-6 w-full items-center justify-center">
            <input type="text" placeholder="Enter Destination" className="flex-1 p-4 border border-gray-200 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-[#1363DF] text-lg" defaultValue="Dubai" />
            <input type="date" className="p-4 border border-gray-200 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-[#1363DF] text-lg" />
            <div className="flex items-center space-x-4">
              <input type="range" min="10" max="100" className="w-40 accent-[#1363DF]" />
              <span className="text-lg font-semibold text-gray-700">$30</span>
            </div>
            <button className={`${premiumTheme.button} text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform text-lg`}>
              Search Now
            </button>
          </div>
        </div>
      </motion.section>

      {/* Routes */}
      <main className="py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bookNow" element={<BookNow />} />
        </Routes>
      </main>
    </Router>
  );
}

export default Hero;
