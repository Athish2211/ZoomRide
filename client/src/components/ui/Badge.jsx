import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Badge = React.forwardRef(({ 
  children, 
  variant = 'default', 
  size = 'md', 
  className, 
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-300';
  
  const variants = {
    default: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 text-white',
    info: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white',
    ghost: 'bg-white/10 backdrop-blur-md text-white border border-white/20'
  };
  
  const sizes = {
    sm: 'px-2 py-1 text-xs rounded-lg',
    md: 'px-3 py-1.5 text-sm rounded-xl',
    lg: 'px-4 py-2 text-base rounded-xl'
  };

  const classes = twMerge(
    clsx(baseClasses, variants[variant], sizes[size], className)
  );

  return (
    <span ref={ref} className={classes} {...props}>
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
