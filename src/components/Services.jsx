import { motion } from 'framer-motion';

const services = [
    {
        id: 1,
        title: 'Flight Booking',
        description: 'Best deals on business and economy class flights worldwide.',
        icon: '✈️'
    },
    {
        id: 2,
        title: 'Hotel Reservations',
        description: 'From luxury resorts to cozy boutique hotels, we find your perfect stay.',
        icon: '🏨'
    },
    {
        id: 3,
        title: 'Custom Tours',
        description: 'Tailor-made itineraries crafted to match your personal interests.',
        icon: '🗺️'
    },
    {
        id: 4,
        title: 'Travel Insurance',
        description: 'Comprehensive coverage for a safe and worry-free journey.',
        icon: '🛡️'
    },
    {
        id: 5,
        title: 'Cruises',
        description: 'Sail the seven seas with our exclusive cruise packages.',
        icon: '🚢'
    },
    {
        id: 6,
        title: 'Visa Assistance',
        description: 'Guidance and support for smooth visa processing.',
        icon: '🛂'
    }
];

function Services() {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Services</span>
                    <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4">
                        Everything You Need for a Perfect Trip
                    </h2>
                    <div className="w-24 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                            className="p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 transition-all duration-300 shadow-sm"
                        >
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-4xl mb-6 shadow-inner">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
