import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_NAME, NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * Footer component with navigation links and social media icons.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-10">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold text-primary mb-4">{BUSINESS_NAME}</h3>
          <p className="text-gray-300 text-sm">
            Kami adalah mitra terpercaya Anda dalam mencapai kesuksesan bisnis.
            Dedikasi kami untuk inovasi dan kepuasan pelanggan adalah inti dari setiap layanan yang kami berikan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-primary transition-colors duration-200">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = LucideIcons[social.icon];
              if (!IconComponent) return null; // Ensure icon exists
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <IconComponent size={24} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
        &copy; {currentYear} {BUSINESS_NAME}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;