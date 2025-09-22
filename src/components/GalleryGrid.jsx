import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * @typedef {object} GalleryImage
 * @property {string} src - Image source URL.
 * @property {string} alt - Alt text for the image.
 * @property {string} category - Category of the image.
 */

/**
 * GalleryGrid component to display a grid of images with lazy loading, fade-in, and a simple lightbox.
 * @param {object} props - Component props.
 * @param {GalleryImage[]} props.images - Array of image objects.
 * @param {string} [props.className] - Additional CSS classes.
 */
const GalleryGrid = ({ images, className = '' }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ${className}`}>
      {images.map((image, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md"
          onClick={() => openLightbox(image)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy" // Lazy-load for performance
          />
          <div className="absolute inset-0 bg-dark bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-lg font-semibold">{image.category}</p>
          </div>
        </motion.div>
      ))}

      {/* Simple Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[9999]"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative max-w-4xl max-h-[90vh] mx-auto p-4"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-xl"
            />
            <p className="mt-4 text-center text-white text-lg">{selectedImage.alt}</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default GalleryGrid;