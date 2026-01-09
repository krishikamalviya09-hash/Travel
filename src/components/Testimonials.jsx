import { motion } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        location: 'New York, USA',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 5,
        text: "The trip to Bali was absolutely magical! Every detail was taken care of, from the airport pickup to the amazing villa. Highly recommended!",
    },
    {
        id: 2,
        name: 'Michael Chen',
        location: 'Toronto, Canada',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 5,
        text: "I've travelled with many agencies, but TravelPro is on another level. The custom itinerary for Japan was perfect. I saw things I would have never found myself.",
    },
    {
        id: 3,
        name: 'Emma Watson',
        location: 'London, UK',
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4,
        text: "Great experience booking our honeymoon in Maldives. Support team was very responsive when we had a minor flight delay. Will book again.",
    }
];

function Testimonials() {
    return (
        <section className="py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 mb-4">
                        What Our Travelers Say
                    </h2>
                    <div className="w-24 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center mb-6">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-blue-200"
                                    />
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">{review.name}</h3>
                                        <p className="text-sm text-gray-500">{review.location}</p>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={`text-xl ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                                    ))}
                                </div>
                                <p className="text-gray-600 italic leading-relaxed">"{review.text}"</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
