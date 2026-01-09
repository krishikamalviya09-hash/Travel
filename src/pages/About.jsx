import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Services from '../components/Services';


function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto max-w-6xl text-center"
      >
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 mb-6 drop-shadow-sm">
            About TravelPro
          </h1>
          <div className="w-24 h-2 bg-blue-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Curating unforgettable journeys since 2010. We don't just book trips; we craft experiences that stay with you forever.
          </p>
        </div>

        <Services />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-12 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Adventure?</h2>
            <p className="mb-8 text-xl text-blue-100">Let's turn your travel dreams into reality today.</p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300">
              Contact Us Now
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>
        </motion.div>

      </motion.div>
    </div>

  );

}

export default About;
