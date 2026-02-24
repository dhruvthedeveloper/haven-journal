import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJournal } from '../context/JournalContext';
import { selectFramework } from '../lib/frameworkMapper';
import { generatePrompt } from '../lib/api';
import { getFallbackPrompt } from '../lib/fallbackPrompts';
import { FRAMEWORK_LABELS } from '../lib/constants';
import PageShell from '../components/layout/PageShell';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import CollapsibleSection from '../components/ui/CollapsibleSection';

export default function PromptDisplay() {
  const navigate = useNavigate();
  const { session, setPrompt, setFramework } = useJournal();
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fetchPrompt = async () => {
    setLoading(true);
    setIsFallback(false);

    const mood = session.mood?.key;
    const intensity = session.intensity;
    const context = session.context?.key;

    if (!mood || !context) {
      navigate('/check-in');
      return;
    }

    const framework = selectFramework(mood, intensity, context);
    setFramework(framework);

    try {
      const data = await generatePrompt({
        mood: session.mood.label,
        intensity,
        context: session.context.label,
        framework: FRAMEWORK_LABELS[framework] || framework,
      });
      setPrompt({
        title: data.prompt_title,
        main: data.main_prompt,
        subPrompts: data.sub_prompts || [],
        whyThisWorks: data.why_this_works,
        frameworkName: data.framework_name,
      });
    } catch {
      const fallback = getFallbackPrompt(framework);
      setPrompt({
        title: fallback.prompt_title,
        main: fallback.main_prompt,
        subPrompts: fallback.sub_prompts || [],
        whyThisWorks: fallback.why_this_works,
        frameworkName: fallback.framework_name,
      });
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompt();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const prompt = session.prompt;

  return (
    <PageShell>
      <button
        onClick={() => navigate('/check-in')}
        className="flex items-center gap-1 text-sm text-haven-text-muted hover:text-haven-text-soft transition-colors mb-6 cursor-pointer"
        aria-label="Go back"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {loading && <Spinner />}

      {!loading && prompt && (
        <div className="space-y-6 animate-slide-up">
          <Badge>
            Technique: {prompt.frameworkName}
          </Badge>

          {isFallback && (
            <p className="text-xs text-haven-text-muted bg-haven-surface rounded-lg px-3 py-2">
              We generated this prompt offline. It may be less personalized than usual.
            </p>
          )}

          <h2 className="text-2xl font-semibold text-haven-text">
            {prompt.title}
          </h2>

          <p className="text-lg text-haven-text leading-relaxed">
            {prompt.main}
          </p>

          {prompt.subPrompts?.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-haven-text-muted uppercase tracking-wide">
                If you want to go deeper
              </p>
              <ul className="space-y-2">
                {prompt.subPrompts.map((sub, i) => (
                  <li key={i} className="text-sm text-haven-text-soft pl-4 border-l-2 border-haven-border">
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <CollapsibleSection title="Why this technique?">
            {prompt.whyThisWorks}
          </CollapsibleSection>

          <div className="space-y-3 pt-4">
            <Button onClick={() => navigate('/write')} className="w-full text-base">
              Start Writing
            </Button>
            <Button
              variant="ghost"
              onClick={fetchPrompt}
              className="w-full"
            >
              Give me a different prompt
            </Button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
