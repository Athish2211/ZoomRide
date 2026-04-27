import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const GradientText = React.forwardRef(({ 
  children, 
  variant = 'primary',
  className, 
  ...props 
}, ref) => {
  const baseClasses = 'bg-clip-text text-transparent font-bold';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400',
    secondary: 'bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400',
    accent: 'bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400',
    success: 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400',
    neon: 'bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400'
  };

  const classes = twMerge(
    clsx(baseClasses, variants[variant], className)
  );

  return (
    <span ref={ref} className={classes} {...props}>
      {children}
    </span>
  );
});

GradientText.displayName = 'GradientText';
