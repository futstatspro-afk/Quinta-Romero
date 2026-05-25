import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest-900 disabled:pointer-events-none disabled:opacity-50';
    
    const variants = {
      primary: 'bg-forest-900 text-warm-white hover:bg-forest-800 shadow-sm',
      secondary: 'bg-champagne text-forest-900 hover:bg-champagne-light shadow-sm',
      outline: 'border border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-warm-white',
      ghost: 'hover:bg-forest-900/5 text-forest-900',
    };
    
    const sizes = {
      sm: 'h-9 px-4 text-xs tracking-widest uppercase',
      md: 'h-11 px-8 text-sm tracking-wider uppercase',
      lg: 'h-14 px-10 text-base tracking-widest uppercase',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
