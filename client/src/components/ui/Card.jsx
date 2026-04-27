import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = React.forwardRef(({ 
  children, 
  variant = 'default', 
  className, 
  ...props 
}, ref) => {
  const baseClasses = 'relative overflow-hidden transition-all duration-300';
  
  const variants = {
    default: 'bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl hover:shadow-2xl',
    glass: 'bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl hover:shadow-3xl',
    solid: 'bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-xl hover:shadow-2xl',
    neon: 'bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-md border border-blue-500/30 rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-2xl hover:shadow-blue-500/30'
  };

  const classes = twMerge(
    clsx(baseClasses, variants[variant], className)
  );

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';
