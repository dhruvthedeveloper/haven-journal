import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJournal } from '../context/JournalContext';
import { useTimer } from '../hooks/useTimer';
import { AFFIRMATIONS } from '../lib/constants';
import PageShell from '../components/layout/PageShell';
import Button from '../components/ui/Button';

export default function JournalEntry() {
  const navigate = useNavigate();
  const { session, saveEntry, resetSession } = useJournal();
  const { formatTime } = useTimer();
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [affirmation] = useState(() =>
    AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]
  );

  const prompt = session.prompt;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => {
    if (!prompt) {
      navigate('/check-in', { replace: true });
    }
  }, [prompt, navigate]);

  if (!prompt) {
    return null;
  }

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);

    const entry = {
      createdAt: new Date().toISOString(),
      mood: {
        category: session.mood.key,
        intensity: session.intensity,
        context: session.context.key,
      },
      framework: session.framework,
      prompt: {
        title: prompt.title,
        main: prompt.main,
        subPrompts: prompt.subPrompts,
        whyThisWorks: prompt.whyThisWorks,
        frameworkName: prompt.frameworkName,
      },
      entry: text,
      wordCount,
    };

    try {
      await saveEntry(entry);
      setSaved(true);
    } catch (err) {
      setSaveError(err.message || 'Failed to save. Your text is safe — try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleWriteAnother = () => {
    resetSession();
    navigate('/check-in');
  };

  if (saved) {
    return (
      <PageShell className="flex flex-col items-center justify-center text-center">
        <div className="space-y-6 animate-slide-up">
          <div className="w-16 h-16 rounded-full bg-haven-sage-light flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-haven-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-lg text-haven-text font-medium">{affirmation}</p>
          <div className="space-y-3 w-full max-w-xs mx-auto">
            <Button onClick={handleWriteAnother} className="w-full">
              Write another entry
            </Button>
            <Button variant="ghost" onClick={() => navigate('/entries')} className="w-full">
              View past entries
            </Button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell className="flex flex-col pb-4">
      {/* Sticky prompt header */}
      <div className="sticky top-0 bg-haven-bg/95 backdrop-blur-sm pb-4 -mx-5 px-5 pt-2 z-10 border-b border-haven-border mb-4">
        <p className="text-sm text-haven-sage font-medium">{prompt.title}</p>
        <p className="text-sm text-haven-text-soft leading-relaxed mt-1">{prompt.main}</p>
      </div>

      {/* Writing area */}
      <div className="flex-1">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Start writing... there's no wrong way to do this."
          className="w-full min-h-[50vh] bg-transparent font-journal text-haven-text text-base leading-[1.8] resize-none focus:outline-none placeholder:text-haven-text-muted/60"
          autoFocus
          aria-label="Journal entry"
        />
      </div>

      {/* Error banner */}
      {saveError && (
        <div className="bg-haven-terracotta/10 border border-haven-terracotta/30 rounded-lg px-4 py-2 mb-3">
          <p className="text-sm text-haven-terracotta">{saveError}</p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-haven-border mt-auto">
        <div className="text-xs text-haven-text-muted space-y-0.5">
          <p>You've been writing for {formatTime()}</p>
          <p>{wordCount} {wordCount === 1 ? 'word' : 'words'}</p>
        </div>
        <Button
          onClick={handleSave}
          disabled={text.trim().length === 0 || saving}
          className={text.trim().length === 0 || saving ? 'opacity-50 cursor-not-allowed' : ''}
        >
          {saving ? 'Saving…' : 'Save Entry'}
        </Button>
      </div>
    </PageShell>
  );
}
