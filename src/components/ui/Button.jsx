export default function Button({ children, variant = 'primary', onClick, className = '', ...props }) {
  const base = 'rounded-xl px-6 py-3 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-haven-sage/50 focus:ring-offset-2 focus:ring-offset-haven-bg cursor-pointer';

  const variants = {
    primary: 'bg-haven-sage text-white hover:bg-haven-sage-dark',
    secondary: 'bg-haven-surface text-haven-text border border-haven-border hover:bg-haven-border',
    ghost: 'text-haven-sage hover:text-haven-sage-dark hover:bg-haven-sage-light',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
