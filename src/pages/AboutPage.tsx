import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">About AutoSpace</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            AutoSpace is your trusted companion in the journey of finding the perfect used car. We aggregate listings from verified platforms across India, making it easier for you to compare and find the best deals in one place.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-4">How We Work</h2>
          <p className="text-gray-600 mb-6">
            We do not sell cars directly. Instead, we connect you with verified listings from established platforms. Our service helps you save time by bringing together deals from multiple sources, allowing you to make informed decisions about your car purchase.
          </p>
          
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">Our Commitment</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Verified listings from trusted sources</li>
              <li>✓ Real-time price comparisons</li>
              <li>✓ Transparent information</li>
              <li>✓ User privacy protection</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <MapPin className="text-blue-600 h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
                <p className="text-gray-600">
                  1234 Car Street, Auto Building<br />
                  Bangalore, Karnataka 560001<br />
                  India
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Mail className="text-blue-600 h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                <a href="mailto:support@autospace.live" className="text-blue-600 hover:text-blue-700">
                  support@autospace.live
                </a>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Phone className="text-blue-600 h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                <p className="text-gray-600">+91 1234567890</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>Privacy Notice:</strong> We do not collect or sell personal information. This site only aggregates and displays car listings from verified sources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;