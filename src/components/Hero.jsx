import { motion } from 'framer-motion';
import heroImage from '../assets/travel-world.png';

// Premium Theme Colors & Fonts
const premiumTheme = {
  primaryBg: 'bg-white',
  button: 'bg-gradient-to-r from-[#1363DF] to-[#2155CD]',
  cardBg: 'bg-white bg-opacity-95',
  shadow: 'shadow-2xl',
};

function Hero() {
  return (
    /* Hero Section */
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
        className="absolute inset-0 w-full h-full object-cover"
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
  );
}

export default Hero;
