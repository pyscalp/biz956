import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Card content.
 * @param {boolean} [props.hoverEffect=true] - Whether to apply a hover effect.
 */
const Card = ({ children, className = '', hoverEffect = true, ...props }) => {
  const baseStyles = 'bg-white rounded-lg shadow-md p-6';
  const hoverStyles = hoverEffect ? 'transition-transform duration-300 hover:scale-[1.02]' : '';

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;