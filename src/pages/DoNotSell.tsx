import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

const DoNotSell: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-6">
          <Shield className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-4xl font-bold text-gray-800">Do Not Sell My Data</h1>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Privacy Rights</h2>
              <p className="text-gray-600 mb-4">
                At AutoSpace, we take your privacy seriously. We do not sell your personal information 
                to third parties. Our service operates as a car listing aggregator, and we only collect 
                essential information to provide you with our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Information We Collect</h2>
              <p className="text-gray-600 mb-4">
                We collect minimal information necessary to provide our services:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Search preferences</li>
                <li>Wishlist data (stored locally in your browser)</li>
                <li>Basic analytics data to improve our service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Control Over Your Data</h2>
              <p className="text-gray-600 mb-4">
                You have complete control over your data:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Clear your wishlist at any time</li>
                <li>Use private browsing to prevent data collection</li>
                <li>Opt-out of cookies through your browser settings</li>
                <li>Request deletion of any stored information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Data Deletion Request</h2>
              <p className="text-gray-600 mb-4">
                To request the deletion of any data we may have collected about you, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-800">Email: privacy@autospace.live</p>
                <p className="text-gray-800">Phone: +91 1234567890</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Additional Privacy Information</h2>
              <p className="text-gray-600 mb-4">
                For more detailed information about how we handle your data, please review our:
              </p>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="text-blue-600 hover:text-blue-700">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/cookies" className="text-blue-600 hover:text-blue-700">Cookie Policy</Link>
                </li>
                <li>
                  <Link to="/terms" className="text-blue-600 hover:text-blue-700">Terms of Service</Link>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoNotSell;