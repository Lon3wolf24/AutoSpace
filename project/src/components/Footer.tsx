import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-blue-600 mb-4">Auto<span className="text-teal-500">Space</span></h3>
            <p className="text-gray-600 mb-4">
              Your one-stop destination for finding the perfect used car. We do not sell cars directly. This site redirects to verified listings from other platforms.
            </p>
          </div>
          
          {/* Contact & Privacy */}
          <div>
            <h4 className="font-bold text-gray-800 uppercase tracking-wider mb-4">Contact</h4>
            <p className="text-gray-600 mb-4">Email: support@autospace.live</p>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">
                We do not collect or sell personal information. This site only aggregates and displays car listings from verified sources.
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} AutoSpace. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Terms</a>
            <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;