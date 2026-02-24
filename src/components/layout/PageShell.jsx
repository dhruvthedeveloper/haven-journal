export default function PageShell({ children, className = '' }) {
  return (
    <div className={`min-h-screen px-5 py-8 max-w-lg mx-auto animate-fade-in ${className}`}>
      {children}
    </div>
  );
}
