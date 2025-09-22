import React from 'react';

/**
 * MapPlaceholder component to display a static map image or iframe placeholder.
 * @param {object} props - Component props.
 * @param {string} [props.className] - Additional CSS classes.
 */
const MapPlaceholder = ({ className = '' }) => {
  return (
    <div className={`w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-md flex items-center justify-center text-gray-500 ${className}`}>
      {/* You can replace this with an actual Google Maps iframe or static image */}
      <p className="text-lg font-medium">Lokasi Bisnis Kami (Placeholder Map)</p>
    </div>
  );
};

export default MapPlaceholder;