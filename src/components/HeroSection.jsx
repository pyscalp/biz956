import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * HeroSection component with animated headline and CTA.
 */
const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90"></div>

      {/* Content */}
      <div className="relative z-10 container px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto"
        >
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
            Transformasi Bisnis Anda Dimulai Di Sini
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg sm:text-xl lg:text-2xl mb-8 opacity-90">
            Kami menyediakan solusi inovatif dan strategis untuk mendorong pertumbuhan dan kesuksesan bisnis Anda.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/contact">
              <Button variant="secondary" size="lg" className="shadow-lg">
                Mulai Sekarang
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;