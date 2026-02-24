export default function Card({ emoji, label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-1.5 p-4 rounded-xl border-2 transition-all duration-200
        cursor-pointer focus:outline-none focus:ring-2 focus:ring-haven-sage/50
        ${selected
          ? 'border-haven-sage bg-haven-sage-light'
          : 'border-haven-border bg-haven-surface hover:border-haven-text-muted hover:bg-haven-border'
        }
      `}
      aria-pressed={selected}
      aria-label={label}
    >
      <span className="text-2xl" role="img" aria-hidden="true">{emoji}</span>
      <span className="text-sm font-medium text-haven-text">{label}</span>
    </button>
  );
}
