export default function Badge({ children, className = '' }) {
  return (
    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full bg-haven-sage-light text-haven-sage ${className}`}>
      {children}
    </span>
  );
}
