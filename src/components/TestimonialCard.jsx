import React from 'react';
import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * @typedef {object} TestimonialItem
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The author of the testimonial.
 * @property {string} company - The company of the author.
 */

/**
 * TestimonialCard component to display a single testimonial.
 * @param {object} props - Component props.
 * @param {TestimonialItem} props.testimonial - Testimonial data.
 * @param {string} [props.className] - Additional CSS classes.
 */
const TestimonialCard = ({ testimonial, className = '' }) => {
  return (
    <Card className={`relative p-8 text-center ${className}`}>
      <Quote size={40} className="text-primary absolute top-4 left-4 opacity-20" />
      <p className="text-lg italic text-dark mb-4">"{testimonial.quote}"</p>
      <p className="font-semibold text-primary">{testimonial.author}</p>
      <p className="text-sm text-gray">{testimonial.company}</p>
    </Card>
  );
};

export default TestimonialCard;