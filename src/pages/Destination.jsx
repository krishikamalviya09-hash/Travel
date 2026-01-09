import { motion } from 'framer-motion';
import DestinationCard from '../components/DestinationCard';
import sampleImage from '../assets/tokyo.png';
import sampleImage2 from '../assets/Bali.png';
import sampleImage3 from '../assets/maldives.png';
import sampleImage4 from '../assets/europe.png';
import sampleImage5 from '../assets/singapore.png';
import sampleImage6 from '../assets/Dubai.png';
import sampleImage7 from '../assets/paris.png';
import sampleImage8 from '../assets/newyork.png';
import sampleImage9 from '../assets/tajMahal.png';
import sampleImage10 from '../assets/goa.png';
import sampleImage11 from '../assets/kerala.png';
import sampleImage12 from '../assets/rajasthan.png';
import sampleImage13 from '../assets/lakshadweep.png';
import sampleImage14 from '../assets/kashmir.png';
import sampleImage15 from '../assets/meghalaya.png';
import sampleImage16 from '../assets/himachal.png';
import sampleImage17 from '../assets/pachmari.png';






function Destination() {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="container mx-auto px-6 py-10 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"
    >
      <h1 className="text-5xl font-extrabold text-blue-700 text-center mb-16 drop-shadow-lg">
        Our Destinations
      </h1>

      {/* Indian Destinations */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-blue-500 pb-2 inline-block">
          Discover India
        </h2>
        <div className="flex flex-nowrap overflow-x-auto gap-8">
          {[
            { title: "Taj Mahal, Agra", image: sampleImage9, price: "150" },
            { title: "Goa Beaches", image: sampleImage10, price: "120" },
            { title: "Kerala Backwaters", image: sampleImage11, price: "140" },
            { title: "Rajasthan Desert", image: sampleImage12, price: "150" },
            { title: "Lakshadweep Islands", image: sampleImage13, price: "120" },
            { title: "Jammu Kashmir", image: sampleImage14, price: "140" },
            { title: "Meghalaya", image: sampleImage15, price: "150" },
            { title: "Himachal Pradesh", image: sampleImage16, price: "120" },
            { title: "Pachmarhi", image: sampleImage17, price: "140" },
          ].map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex-none w-[300px]"
            >
              <DestinationCard {...dest} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* International Destinations */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-blue-500 pb-2 inline-block">
          International Destinations
        </h2>
        <div className="flex flex-nowrap overflow-x-auto gap-8">
          {[
            { title: "Tokyo", image: sampleImage, price: "260" },
            { title: "Bali", image: sampleImage2, price: "150" },
            { title: "Maldives", image: sampleImage3, price: "210" },
            { title: "Europe", image: sampleImage4, price: "260" },
            { title: "Singapore", image: sampleImage5, price: "150" },
            { title: "Dubai", image: sampleImage6, price: "210" },
            { title: "Paris", image: sampleImage7, price: "260" },
            { title: "New York", image: sampleImage8, price: "150" },
          ].map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex-none w-[300px]"
            >
              <DestinationCard {...dest} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Destination;
