import { INTENSITY_LABELS } from '../../lib/constants';

export default function IntensitySlider({ value, onChange }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between gap-2">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              flex-1 py-3 rounded-xl text-center font-medium transition-all duration-200
              cursor-pointer focus:outline-none focus:ring-2 focus:ring-haven-sage/50
              ${value === n
                ? 'bg-haven-sage text-white'
                : 'bg-haven-surface border border-haven-border text-haven-text hover:border-haven-text-muted'
              }
            `}
            aria-label={`Intensity ${n}: ${INTENSITY_LABELS[n]}`}
            aria-pressed={value === n}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-haven-text-muted">
        <span>A little</span>
        <span>Very strongly</span>
      </div>
      <p className="text-center text-sm text-haven-text-soft font-medium">
        {INTENSITY_LABELS[value]}
      </p>
    </div>
  );
}
