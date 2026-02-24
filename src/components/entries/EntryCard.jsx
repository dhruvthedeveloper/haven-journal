import Badge from '../ui/Badge';
import { MOODS, CONTEXTS, FRAMEWORK_LABELS } from '../../lib/constants';

export default function EntryCard({ entry, expanded, onToggle }) {
  const mood = MOODS.find(m => m.key === entry.mood.category);
  const context = CONTEXTS.find(c => c.key === entry.mood.context);
  const date = new Date(entry.createdAt);

  return (
    <div className="border border-haven-border rounded-xl bg-white overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left p-4 hover:bg-haven-surface/50 transition-colors cursor-pointer"
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-haven-text-muted">
              {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              {" \u2022 "}
              {date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {mood && (
                <Badge>{mood.emoji} {mood.label} {"\u2014"} {entry.mood.intensity}/5</Badge>
              )}
              {context && context.key !== 'rather_not_say' && (
                <Badge className="bg-haven-surface text-haven-text-soft">{context.emoji} {context.label}</Badge>
              )}
            </div>
            <p className="text-sm text-haven-text-soft mt-2 truncate">
              {entry.entry.slice(0, 100)}{entry.entry.length > 100 ? '...' : ''}
            </p>
          </div>
          <svg
            className={`w-4 h-4 text-haven-text-muted flex-shrink-0 mt-1 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-haven-border animate-fade-in">
          <div className="mt-3 space-y-4">
            <div>
              <p className="text-xs font-medium text-haven-text-muted uppercase tracking-wide mb-1">
                Technique: {FRAMEWORK_LABELS[entry.framework] || entry.prompt.frameworkName}
              </p>
              <p className="text-sm text-haven-sage font-medium">{entry.prompt.title}</p>
              <p className="text-sm text-haven-text-soft mt-1">{entry.prompt.main}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-haven-text-muted uppercase tracking-wide mb-1">Your entry</p>
              <p className="text-sm text-haven-text leading-relaxed whitespace-pre-wrap">{entry.entry}</p>
            </div>
            {entry.prompt.whyThisWorks && (
              <div className="text-xs text-haven-text-muted bg-haven-surface rounded-lg p-3 leading-relaxed">
                <span className="font-medium">Why this technique?</span> {entry.prompt.whyThisWorks}
              </div>
            )}
            <p className="text-xs text-haven-text-muted">{entry.wordCount} words</p>
          </div>
        </div>
      )}
    </div>
  );
}
