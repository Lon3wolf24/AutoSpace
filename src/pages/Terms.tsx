import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Terms of Service</h1>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Introduction</h2>
              <p className="text-gray-600 mb-4">
                Welcome to AutoSpace. By accessing or using our website, you agree to be bound by these Terms of Service. 
                If you disagree with any part of these terms, you may not access our service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Service Description</h2>
              <p className="text-gray-600 mb-4">
                AutoSpace is a car listing aggregator platform that displays vehicle listings from various sources. 
                We do not sell vehicles directly but provide a service to help users find and compare vehicle listings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">3. User Responsibilities</h2>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Provide accurate information when using our services</li>
                <li>Use the service only for lawful purposes</li>
                <li>Not attempt to circumvent any security features</li>
                <li>Report any suspicious or fraudulent listings</li>
                <li>Verify all information directly with sellers</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                AutoSpace is not responsible for the accuracy of listings, seller behavior, or transaction outcomes. 
                We are a listing aggregator and do not verify individual listings or sellers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Intellectual Property</h2>
              <p className="text-gray-600 mb-4">
                All content on AutoSpace, including but not limited to text, graphics, logos, and software, 
                is the property of AutoSpace or its content suppliers and is protected by copyright laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Changes to Terms</h2>
              <p className="text-gray-600 mb-4">
                We reserve the right to modify these terms at any time. We will notify users of any material changes 
                by posting the new Terms of Service on this page.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms of Service, please contact us at support@autospace.live
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;