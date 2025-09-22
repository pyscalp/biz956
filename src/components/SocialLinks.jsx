import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';

/**
 * SocialLinks component to display a list of social media icons.
 * @param {object} props - Component props.
 * @param {string} [props.className] - Additional CSS classes for the container.
 * @param {string} [props.iconClassName] - Additional CSS classes for each icon.
 */
const SocialLinks = ({ className = '', iconClassName = '' }) => {
  return (
    <div className={`flex space-x-4 ${className}`}>
      {SOCIAL_LINKS.map((social) => {
        const IconComponent = LucideIcons[social.icon];
        if (!IconComponent) return null;
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-gray hover:text-primary transition-colors duration-200 ${iconClassName}`}
            aria-label={social.name}
          >
            <IconComponent size={24} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;