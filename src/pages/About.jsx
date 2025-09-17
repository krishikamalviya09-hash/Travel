import { motion} from 'framer-motion';
import { useNavigate } from 'react-router-dom';


function About() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="container mx-auto px-6 py-16 text-center bg-gradient-to-b from-white to-blue-50"
    >
      <h1 className="text-5xl font-extrabold text-blue-800 mb-8 leading-tight">
        About Our Travel Agency
      </h1>
      <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
        We offer premium travel packages to the most exotic destinations around the world.
        Experience unparalleled service and unforgettable journeys designed just for you.
        Our team ensures that every trip becomes a cherished memory.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white rounded-lg shadow-lg"
        >
          <h3 className="text-2xl font-bold text-blue-600 mb-4">Expert Guides</h3>
          <p className="text-gray-600">Professional guides with deep local knowledge and years of experience.</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white rounded-lg shadow-lg"
        >
          <h3 className="text-2xl font-bold text-blue-600 mb-4">Custom Packages</h3>
          <p className="text-gray-600">Tailored travel experiences designed to match your preferences and style.</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white rounded-lg shadow-lg"
        >
          <h3 className="text-2xl font-bold text-blue-600 mb-4">24/7 Support</h3>
          <p className="text-gray-600">Round-the-clock assistance ensuring a smooth and worry-free journey.</p>
        </motion.div>
      </div>

      <div className="mt-16 bg-blue-700 text-white p-8 rounded-xl">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Adventure?</h2>
        <p className="mb-6 text-lg">Contact us today and let's plan your next unforgettable journey together.</p>
        <button 
          onClick={() => navigate('/contact')}
          className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors">
          Contact Us
        </button>
      </div>
   
    </motion.div>
   
  );
  
}

export default About;
