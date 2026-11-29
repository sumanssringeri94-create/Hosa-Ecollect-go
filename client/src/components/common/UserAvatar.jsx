import React from 'react';

export default function UserAvatar({ name, className = '' }) {
  const initial = name?.trim().charAt(0).toUpperCase() || '?';

  return (
    <span
      aria-label={name ? `${name} avatar` : 'User avatar'}
      className={`flex items-center justify-center rounded-full bg-pastel-blue text-brand-blue font-extrabold border border-pastel-blueBorder ${className}`}
    >
      {initial}
    </span>
  );
}
