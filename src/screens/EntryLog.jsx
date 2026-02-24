import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJournal } from '../context/JournalContext';
import { MOODS } from '../lib/constants';
import PageShell from '../components/layout/PageShell';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import EntryCard from '../components/entries/EntryCard';

export default function EntryLog() {
  const navigate = useNavigate();
  const { entries, entriesLoading, entriesError, resetSession } = useJournal();
  const [expandedId, setExpandedId] = useState(null);
  const [moodFilter, setMoodFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  const filtered = entries
    .filter(e => moodFilter === 'all' || e.mood.category === moodFilter)
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const handleNewEntry = () => {
    resetSession();
    navigate('/check-in');
  };

  return (
    <PageShell>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="text-haven-text-muted hover:text-haven-text-soft transition-colors cursor-pointer"
            aria-label="Go home"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-xl font-semibold text-haven-text">Your Journal</h2>
        </div>
        <Button variant="secondary" onClick={handleNewEntry} className="text-sm py-2 px-4">
          New Entry
        </Button>
      </div>

      {/* Loading state */}
      {entriesLoading ? (
        <div className="flex items-center justify-center py-16">
          <Spinner />
        </div>
      ) : entriesError ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-haven-terracotta">{entriesError}</p>
          <Button onClick={() => window.location.reload()}>Try again</Button>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-haven-text-muted">No entries yet.</p>
          <Button onClick={handleNewEntry}>
            Start your first check-in
          </Button>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <select
              value={moodFilter}
              onChange={e => setMoodFilter(e.target.value)}
              className="text-sm bg-haven-surface border border-haven-border rounded-lg px-3 py-1.5 text-haven-text-soft focus:outline-none focus:ring-2 focus:ring-haven-sage/50"
              aria-label="Filter by mood"
            >
              <option value="all">All moods</option>
              {MOODS.map(m => (
                <option key={m.key} value={m.key}>{m.emoji} {m.label}</option>
              ))}
            </select>
            <button
              onClick={() => setSortOrder(s => s === 'newest' ? 'oldest' : 'newest')}
              className="text-sm text-haven-text-muted hover:text-haven-text-soft transition-colors flex items-center gap-1 cursor-pointer"
              aria-label={`Sort ${sortOrder === 'newest' ? 'oldest' : 'newest'} first`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
            </button>
          </div>

          {/* Entry list */}
          <div className="space-y-3">
            {filtered.map(entry => (
              <EntryCard
                key={entry.id}
                entry={entry}
                expanded={expandedId === entry.id}
                onToggle={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
              />
            ))}
          </div>

          {filtered.length === 0 && entries.length > 0 && (
            <p className="text-center text-haven-text-muted py-8">
              No entries match this filter.
            </p>
          )}
        </>
      )}
    </PageShell>
  );
}
