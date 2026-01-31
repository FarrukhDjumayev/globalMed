
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Senior-level Button with high-end micro-interactions
export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' | 'glass' | 'danger' | 'success', size?: 'sm' | 'md' | 'lg' | 'xl' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-700/95 text-white hover:bg-primary-600 shadow-[0_10px_20px_-5px_rgba(13,59,102,0.4)] dark:bg-primary-600 dark:hover:bg-primary-500',
      outline: 'border-2 border-primary-700/30 text-primary-700 hover:bg-primary-50 dark:border-primary-500/30 dark:text-primary-400 dark:hover:bg-primary-900/30 backdrop-blur-sm',
      ghost: 'hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400',
      glass: 'liquid-glass-heavy hover:bg-white/80 dark:hover:bg-slate-800/80 text-slate-900 dark:text-white border-white/40 dark:border-white/10 shadow-glass',
      danger: 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20',
      success: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/20'
    };
    const sizes = {
      sm: 'px-4 py-2 text-[10px] rounded-xl font-black uppercase tracking-widest',
      md: 'px-6 py-3.5 text-xs font-black rounded-2xl uppercase tracking-widest',
      lg: 'px-10 py-5 text-sm font-black rounded-3xl uppercase tracking-[0.2em]',
      xl: 'px-12 py-6 text-base font-black rounded-[2.5rem] uppercase tracking-[0.3em]'
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-500 active:scale-95 disabled:opacity-50 disabled:pointer-events-none group select-none shrink-0',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

// High-fidelity Card with nested glass effects
export const Card = ({ className, children, onClick, layoutId }: { className?: string; children: React.ReactNode; onClick?: () => void; layoutId?: string }) => (
  <motion.div 
    layoutId={layoutId}
    onClick={onClick}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={onClick ? { scale: 1.01 } : undefined}
    className={cn(
      'liquid-glass-heavy relative overflow-hidden rounded-[2.5rem] transition-all duration-700',
      'border border-white/40 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.3)]',
      onClick && 'cursor-pointer hover:shadow-2xl',
      className
    )}
  >
    {children}
  </motion.div>
);

// Semantic Badge for verification and status
export const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'info' | 'error', className?: string }) => {
  const styles = {
    default: 'bg-slate-200/50 text-slate-700 dark:bg-white/10 dark:text-slate-300 border-white/20',
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    info: 'bg-primary-500/10 text-primary-600 dark:text-primary-400 border-primary-500/20',
    error: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
  };
  return (
    <span className={cn(
      'px-3.5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border backdrop-blur-xl flex items-center shrink-0',
      styles[variant],
      className
    )}>
      {children}
    </span>
  );
};

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative w-full group">
        {icon && (
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors pointer-events-none">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            "flex h-14 md:h-16 w-full rounded-2xl md:rounded-[1.5rem] border border-slate-200/50 bg-white/40 px-6 py-2 text-base backdrop-blur-xl transition-all duration-500",
            "placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 dark:bg-slate-950/40 dark:border-white/5 dark:text-white",
            icon && "pl-16",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

// Premium Segmented Control for Toggles
export const SegmentedControl = ({ 
  options, 
  value, 
  onChange, 
  className 
}: { 
  options: { value: string; label: string; icon?: React.ReactNode }[]; 
  value: string; 
  onChange: (v: string) => void; 
  className?: string;
}) => {
  return (
    <div className={cn(
      "inline-flex p-1.5 liquid-glass rounded-2xl border border-white/30 dark:border-white/5 shadow-inner", 
      className
    )}>
      {options.map((opt) => {
        const isActive = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center space-x-2 shrink-0 z-10",
              isActive 
                ? "text-white" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
            <span className="truncate">{opt.label}</span>
            {isActive && (
              <motion.div
                layoutId="segment-active-overlay"
                className="absolute inset-0 bg-primary-700 dark:bg-primary-600 rounded-xl shadow-lg -z-10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
