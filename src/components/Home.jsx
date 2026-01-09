import { motion } from 'framer-motion';
import DestinationCard from './DestinationCard';
import Testimonials from './Testimonials';

import sampleImage from '../assets/Dubai.png';
import sampleImage2 from '../assets/maldives.png';
import sampleImage3 from '../assets/europe.png';
import sampleImage4 from '../assets/paris.png';
import sampleImage5 from '../assets/Bali.png';
import sampleImage6 from '../assets/tokyo.png';
import sampleImage7 from '../assets/newyork.png';
import sampleImage8 from '../assets/singapore.png';

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-b from-white to-blue-50"
    >
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-center text-blue-800 mb-12 leading-tight tracking-tight"
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          Explore the World with Us
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        {[
          { title: "Dubai", image: sampleImage, price: "120" },
          { title: "Maldives", image: sampleImage2, price: "250" },
          { title: "Europe", image: sampleImage3, price: "300" },
          { title: "Paris", image: sampleImage4, price: "280" },
          { title: "Bali", image: sampleImage5, price: "200" },
          { title: "Tokyo", image: sampleImage6, price: "350" },
          { title: "New York", image: sampleImage7, price: "400" },
          { title: "Singapore", image: sampleImage8, price: "180" }
        ].map((destination, index) => (
          <motion.div
            key={destination.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: "easeOut"
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <DestinationCard
              title={destination.title}
              image={destination.image}
              price={destination.price}
            />
          </motion.div>
        ))}
      </motion.div>



      {/* Testimonials Section */}
      <Testimonials />
    </motion.div>
  );
}

export default Home;
