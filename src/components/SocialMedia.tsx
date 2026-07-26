import React from 'react';
import { Instagram } from 'lucide-react';

const SocialMedia: React.FC = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 md:p-10">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Follow Us on Instagram
            </h2>
            <p className="text-gray-600 max-w-xl">
              Get the latest car deals, automotive news, and behind-the-scenes content by following us on Instagram.
            </p>
          </div>
          
          <a
            href="https://www.instagram.com/auto_spaceindia?utm_source=qr&igsh=MWlyY3ZjZDZsaXlhNA=="
            className="flex items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-3 px-6 rounded-full hover:opacity-90 transition-opacity"
          >
            <Instagram size={20} className="mr-2" />
            @auto_spaceindia
          </a>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;