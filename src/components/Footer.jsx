import { FaFacebookF } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa';
import logo from '../assets/travel2.png'; // Ensure your logo image is in assets folder


const contactInfo = {
  phone: '+1 234 567 890',
  email: 'info@travelpro.com',
  address: '123 Travel Street, Adventure City'
};

const quickLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Blog', href: '/blog' }
];

const popularDestinations = [
  'Maldives',
  'Switzerland',
  'Bali',
  'Santorini'
];

const services = [
  'Flight Booking',
  'Hotel Reservations',
  'Tour Packages',
  'Travel Insurance',
  'Car Rentals',
  'Cruise Bookings'
];

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 text-white py-10 px-6">
      <div className="max-w-12xl mx-auto flex flex-col md:flex-row justify-between items-start space-y-6 md:space-y-0">
        {/* Branding */}
        <div className="flex flex-col space-y-4 md:w-1/3">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
            <span className="text-4xl font-bold tracking-wide">TravelPro</span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your trusted partner for unforgettable travel experiences. We specialize in creating personalized journeys that turn your travel dreams into reality.
          </p>
          <div className="text-sm space-y-2">
            <p className="flex items-center"><span className="font-semibold mr-2">Phone:</span> {contactInfo.phone}</p>
            <p className="flex items-center"><span className="font-semibold mr-2">Email:</span> {contactInfo.email}</p>
            <p className="flex items-center"><span className="font-semibold mr-2">Address:</span> {contactInfo.address}</p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold mb-2">Connect With Us</h3>
          <div className="flex space-x-6 text-3xl">
            <a href="#" className="hover:text-blue-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400 transition"><FaTwitter/></a>
            <a href="#" className="hover:text-blue-400 transition"><FaInstagram/></a>
            <a href="#" className="hover:text-blue-400 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-8 text-center text-gray-300 text-sm">
        © {new Date().getFullYear()} TravelPro. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
