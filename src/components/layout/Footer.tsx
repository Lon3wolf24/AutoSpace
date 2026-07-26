import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-blue-600 mb-4">Auto<span className="text-teal-500">Space</span></h3>
            <p className="text-gray-600 mb-4">
              Your one-stop destination for finding the perfect used car. Trusted by thousands of satisfied customers across India.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link></li>
              <li><Link to="/browse" className="text-gray-600 hover:text-blue-600 transition-colors">Browse Cars</Link></li>
              <li><Link to="/deals" className="text-gray-600 hover:text-blue-600 transition-colors">Latest Deals</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="font-bold text-gray-800 uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-gray-600 hover:text-blue-600 transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact Us</Link></li>
              <li><Link to="/faqs" className="text-gray-600 hover:text-blue-600 transition-colors">FAQs</Link></li>
              <li><Link to="/terms" className="text-gray-600 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/do-not-sell" className="text-gray-600 hover:text-blue-600 transition-colors">Do Not Sell My Data</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} AutoSpace. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/terms" className="text-gray-500 hover:text-blue-600 text-sm">Terms</Link>
            <Link to="/privacy" className="text-gray-500 hover:text-blue-600 text-sm">Privacy</Link>
            <Link to="/cookies" className="text-gray-500 hover:text-blue-600 text-sm">Cookies</Link>
            <Link to="/sitemap" className="text-gray-500 hover:text-blue-600 text-sm">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;