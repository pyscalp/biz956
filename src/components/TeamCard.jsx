import React from 'react';
import Card from './Card';

/**
 * @typedef {object} TeamMember
 * @property {string} name - Name of the team member.
 * @property {string} role - Role/position of the team member.
 * @property {string} image - URL to the team member's image.
 * @property {string} bio - Short biography or description.
 */

/**
 * TeamCard component to display information about a team member.
 * @param {object} props - Component props.
 * @param {TeamMember} props.member - Team member data.
 * @param {string} [props.className] - Additional CSS classes.
 */
const TeamCard = ({ member, className = '' }) => {
  return (
    <Card className={`text-center ${className}`}>
      <img
        src={member.image}
        alt={member.name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-dark mb-1">{member.name}</h3>
      <p className="text-primary font-medium mb-2">{member.role}</p>
      <p className="text-gray text-sm">{member.bio}</p>
    </Card>
  );
};

export default TeamCard;