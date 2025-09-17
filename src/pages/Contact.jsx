import { motion } from 'framer-motion';

function Contact() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="container mx-auto px-6 py-12 max-w-4xl"
    >
      <h1 className="text-5xl font-extrabold text-blue-700 text-center mb-8 tracking-tight">
      Contact Us
      </h1>
      
      <div className="grid md:grid-cols-2 gap-12 mb-12">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Get in Touch</h2>
        <p className="text-gray-600 leading-relaxed">
        Have questions about our travel packages? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
        <div className="space-y-2">
        <p className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
          </svg>
          contact@travelagency.com
        </p>
        <p className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
          </svg>
          +1 (555) 123-4567
        </p>
        </div>
      </div>

      <form 
        className="bg-white shadow-xl rounded-lg p-8 space-y-6"
        onSubmit={(e) => {
        e.preventDefault();
        const formData = {
          name: e.target.elements[0].value,
          email: e.target.elements[1].value,
          message: e.target.elements[2].value,
          timestamp: new Date().toISOString()
        };
        
        // Get existing messages or initialize empty array
        const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        
        // Add new message
        existingMessages.push(formData);
        
        // Save to localStorage
        localStorage.setItem('contactMessages', JSON.stringify(existingMessages));
        
        // Clear form
        e.target.reset();
        alert('Message sent successfully!');
        }}
      >
        <input
        type="text"
        placeholder="Your Name"
        required
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition duration-200"
        />
        <input
        type="email"
        placeholder="Your Email"
        required
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition duration-200"
        />
        <textarea
        placeholder="Your Message"
        rows="5"
        required
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition duration-200 resize-none"
        ></textarea>
        <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-700 transition duration-300 transform hover:-translate-y-1"
        >
        Send Message
        </button>
      </form>
      </div>
    </motion.div>
    );
}

export default Contact;
