import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, HelpCircle, MessageCircle, FileText, Shield } from 'lucide-react';

const HelpCenter: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Help Center</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <HelpCircle className="w-8 h-8 text-blue-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Getting Started</h2>
            <p className="text-gray-600 mb-4">Learn how to use AutoSpace to find your perfect car.</p>
            <Link to="/faqs" className="text-blue-600 hover:text-blue-700">View FAQs →</Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <MessageCircle className="w-8 h-8 text-blue-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">Contact Support</h2>
            <p className="text-gray-600 mb-4">Get in touch with our customer support team.</p>
            <Link to="/contact" className="text-blue-600 hover:text-blue-700">Contact Us →</Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Common Topics</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">How to Search for Cars</h3>
              <p className="text-gray-600">
                Use our advanced search filters to find cars by brand, model, price range, and location. 
                Save your favorite cars to your wishlist for easy comparison.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Understanding Car Listings</h3>
              <p className="text-gray-600">
                Each listing includes detailed information about the car's specifications, 
                condition, price, and seller details. Verify all information with the seller 
                before making a purchase decision.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Safety Tips</h3>
              <p className="text-gray-600">
                Always meet sellers in safe, public locations. Never send money without 
                verifying the seller and the vehicle. Report any suspicious activity to our support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;