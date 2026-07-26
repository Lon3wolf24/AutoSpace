import React from 'react';

interface AdBannerProps {
  position: 'top' | 'middle' | 'bottom';
}

const AdBanner: React.FC<AdBannerProps> = ({ position }) => {
  return (
    <div className="w-full bg-gray-100 border border-gray-200 rounded-md p-4 text-center">
      <p className="text-gray-500 text-sm">Advertisement</p>
      <div className="h-16 md:h-24 flex items-center justify-center">
        <p className="text-gray-400">
          Google AdSense Banner ({position} position)
        </p>
      </div>
    </div>
  );
};

export default AdBanner;