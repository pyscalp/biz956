import React from 'react';
import Card from './Card';
import * as LucideIcons from 'lucide-react';

/**
 * @typedef {object} ServiceItem
 * @property {string} title - Title of the service.
 * @property {string} description - Description of the service.
 * @property {string} icon - Lucide React icon name.
 */

/**
 * ServiceCard component to display individual service details.
 * @param {object} props - Component props.
 * @param {ServiceItem} props.service - Service data.
 * @param {string} [props.className] - Additional CSS classes.
 */
const ServiceCard = ({ service, className = '' }) => {
  const IconComponent = LucideIcons[service.icon];
  if (!IconComponent) return null; // Ensure icon exists

  return (
    <Card className={`text-center ${className}`}>
      <div className="flex justify-center mb-4">
        <IconComponent size={48} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2">{service.title}</h3>
      <p className="text-gray">{service.description}</p>
    </Card>
  );
};

export default ServiceCard;