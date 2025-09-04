import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white focus:ring-primary-400 disabled:from-dark-600 disabled:to-dark-600 shadow-lg hover:shadow-xl hover:shadow-primary-500/25',
    secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white focus:ring-secondary-400 disabled:from-dark-600 disabled:to-dark-600 shadow-lg hover:shadow-xl hover:shadow-secondary-500/25',
    accent: 'bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white focus:ring-accent-400 disabled:from-dark-600 disabled:to-dark-600 shadow-lg hover:shadow-xl hover:shadow-accent-500/25',
    outline: 'border-2 border-primary-400 text-primary-400 hover:bg-primary-400/10 focus:ring-primary-400 disabled:border-dark-600 disabled:text-dark-600 hover:shadow-lg',
    ghost: 'text-dark-200 hover:text-white hover:bg-white/10 focus:ring-white/20 disabled:text-dark-600',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white focus:ring-red-400 disabled:from-dark-600 disabled:to-dark-600 shadow-lg hover:shadow-xl hover:shadow-red-500/25'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;