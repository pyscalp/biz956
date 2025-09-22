import React, { useState, useMemo } from 'react';
import GalleryGrid from '../components/GalleryGrid';
import Button from '../components/Button';
import { GALLERY_IMAGES } from '../utils/constants';
import { motion } from 'framer-motion';

/**
 * Gallery page component.
 */
const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const categories = useMemo(() => {
    const uniqueCategories = new Set(GALLERY_IMAGES.map(img => img.category));
    return ['All', ...Array.from(uniqueCategories)];
  }, []);

  const filteredImages = useMemo(() => {
    if (filter === 'All') {
      return GALLERY_IMAGES;
    }
    return GALLERY_IMAGES.filter(image => image.category === filter);
  }, [filter]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="py-16 bg-lightgray">
      <div className="container">
        <motion.h1
          className="text-4xl font-bold text-center text-dark mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          Galeri Proyek Kami
        </motion.h1>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? 'primary' : 'outline'}
              onClick={() => setFilter(cat)}
              size="sm"
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <GalleryGrid images={filteredImages} />

        {filteredImages.length === 0 && (
          <motion.p
            className="text-center text-gray-600 text-lg mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Tidak ada gambar untuk kategori ini.
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default Gallery;