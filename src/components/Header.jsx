import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/travel1.png';  // Your logo image

function Header() {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white shadow-lg p-6 flex justify-between items-center"
    >
      {/* Logo only */}
      <div className="flex items-center">
        <Link to="/">
          <img src={logo} alt="Travel Logo" className="h-15 w-15 object-contain" />
        </Link>
      </div>

      {/* Navigation Links with bold text */}
      <nav className="space-x-10 text-[22px] font-semibold">
        <Link to="/" className="hover:text-blue-300 transition">Home</Link>
        <Link to="/destinations" className="hover:text-blue-300 transition">Destinations</Link>
        <Link to="/about" className="hover:text-blue-300 transition">About</Link>
        <Link to="/contact" className="hover:text-blue-300 transition">Contact</Link>
      </nav>

      {/* Book Now Button with blue gradient */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/book')}
        className="cursor-pointer bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500 text-white font-bold px-5 py-2 rounded shadow-lg"
      >
        Book Now
      </motion.button>
    </motion.header>
  );
}

export default Header;
