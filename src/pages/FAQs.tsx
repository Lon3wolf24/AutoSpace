import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const FAQs: React.FC = () => {
  const faqs = [
    {
      question: "How does AutoSpace work?",
      answer: "AutoSpace is a car listing aggregator that brings together verified used car listings from multiple trusted platforms. We help you compare prices and find the best deals without having to visit multiple websites."
    },
    {
      question: "Is AutoSpace a car dealer?",
      answer: "No, AutoSpace is not a car dealer. We are a platform that aggregates car listings from verified sellers and dealers across India. We do not sell cars directly but connect you with legitimate sellers."
    },
    {
      question: "How do I contact a seller?",
      answer: "When you find a car you're interested in, click the 'View Deal' button on the listing. This will take you to the original listing where you can contact the seller directly through their preferred method."
    },
    {
      question: "Are the listed prices negotiable?",
      answer: "Prices are set by individual sellers. While many sellers are open to negotiation, you'll need to discuss this directly with them when you contact them about a specific vehicle."
    },
    {
      question: "How do I save my favorite cars?",
      answer: "Click the heart icon on any car listing to add it to your wishlist. You can view all your saved cars by clicking the heart icon in the top navigation bar or visiting your wishlist page."
    },
    {
      question: "How current are the listings?",
      answer: "We update our listings regularly from our partner platforms. However, we recommend confirming the availability of any vehicle directly with the seller as cars may be sold quickly."
    },
    {
      question: "What should I check before buying a used car?",
      answer: "We recommend: 1) Verifying the car's documentation and history, 2) Getting a professional inspection, 3) Taking a test drive, 4) Checking service records, 5) Comparing prices across listings, and 6) Meeting the seller in a safe, public location."
    },
    {
      question: "How do I report a suspicious listing?",
      answer: "If you encounter a suspicious listing or seller, please contact our support team immediately through our Contact page. Provide as much detail as possible to help us investigate."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h1>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-3">{faq.question}</h2>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 rounded-lg p-6 text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-3">Still have questions?</h2>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you with any other questions you might have.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white font-medium py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQs;