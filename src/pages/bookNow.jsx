import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const BookNow = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [bookingSuccess, setBookingSuccess] = useState(false);

    // Get data passed from DestinationCard
    const { destination, price } = location.state || {};

    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        phone: '',
        destination: destination || '',
        date: '',
        travelers: 1,
        specialRequests: ''
    });

    // Update state if location.state changes (though typically initial render is enough)
    useEffect(() => {
        if (destination) {
            setUserDetails(prev => ({ ...prev, destination: destination }));
        }
    }, [destination]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const calculateTotal = () => {
        const basePrice = parseFloat(price) || 0;
        return basePrice * userDetails.travelers;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const bookingData = {
            id: Date.now(),
            ...userDetails,
            totalPrice: calculateTotal(),
            bookingDate: new Date().toISOString()
        };

        // Save to localStorage
        const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        localStorage.setItem('bookings', JSON.stringify([...existingBookings, bookingData]));

        setBookingSuccess(true);

        // Reset form after delay or close modal
        setTimeout(() => {
            // You might want to redirect to a "My Bookings" page or Home
            // navigate('/'); 
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">

            <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8">

                {/* Booking Form Section */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20"
                >
                    <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-8">
                        Secure Your Adventure
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={userDetails.name}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={userDetails.email}
                                    onChange={handleInputChange}
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={userDetails.phone}
                                    onChange={handleInputChange}
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Travel Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={userDetails.date}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Destination</label>
                            <input
                                type="text"
                                name="destination"
                                value={userDetails.destination}
                                onChange={handleInputChange}
                                placeholder="Where do you want to go?"
                                className={`w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none ${destination ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                                readOnly={!!destination} // Read only if passed from card
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Number of Travelers</label>
                            <input
                                type="number"
                                name="travelers"
                                min="1"
                                max="20"
                                value={userDetails.travelers}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Special Requests</label>
                            <textarea
                                name="specialRequests"
                                rows="3"
                                value={userDetails.specialRequests}
                                onChange={handleInputChange}
                                placeholder="Dietary restrictions, accessibility needs, etc."
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200 outline-none"
                            ></textarea>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform"
                        >
                            Confirm Booking
                        </motion.button>
                    </form>
                </motion.div>

                {/* Order Summary Section */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full md:w-96"
                >
                    <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white rounded-2xl shadow-2xl p-8 sticky top-10">
                        <h3 className="text-2xl font-bold mb-6 border-b border-indigo-700 pb-4">Booking Summary</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="text-indigo-200">Destination</span>
                                <span className="font-semibold text-right">{userDetails.destination || 'Not selected'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-indigo-200">Price per Person</span>
                                <span className="font-semibold">${price || '0'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-indigo-200">Travelers</span>
                                <span className="font-semibold">{userDetails.travelers}</span>
                            </div>
                            <div className="border-t border-indigo-700 pt-4 flex justify-between items-center text-xl font-bold">
                                <span>Total</span>
                                <span>${calculateTotal()}</span>
                            </div>
                        </div>

                        <div className="bg-indigo-800/50 p-4 rounded-xl text-sm text-indigo-200">
                            <p className="mb-2">✓ Free cancellation up to 24h prior</p>
                            <p className="mb-2">✓ Instant confirmation</p>
                            <p>✓ 24/7 Customer Support</p>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Success Modal */}
            <AnimatePresence>
                {bookingSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl"
                        >
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h3>
                            <p className="text-gray-600 mb-6">Your trip to {userDetails.destination} has been successfully booked.</p>
                            <button
                                onClick={() => {
                                    setBookingSuccess(false);
                                    navigate('/');
                                }}
                                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition"
                            >
                                Back to Home
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default BookNow;