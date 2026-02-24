import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJournal } from '../context/JournalContext';
import { MOODS, CONTEXTS } from '../lib/constants';
import PageShell from '../components/layout/PageShell';
import Card from '../components/ui/Card';
import IntensitySlider from '../components/ui/IntensitySlider';
import Button from '../components/ui/Button';

export default function MoodCheckIn() {
  const navigate = useNavigate();
  const { session, setMood, setIntensity, setContext } = useJournal();
  const [step, setStep] = useState(0);

  const handleMoodSelect = (mood) => {
    setMood(mood);
    setStep(1);
  };

  const handleIntensityContinue = () => {
    setStep(2);
  };

  const handleContextSelect = (context) => {
    setContext(context);
    navigate('/prompt');
  };

  const handleBack = () => {
    if (step === 0) {
      navigate('/');
    } else {
      setStep(step - 1);
    }
  };

  return (
    <PageShell>
      {/* Back button */}
      <button
        onClick={handleBack}
        className="flex items-center gap-1 text-sm text-haven-text-muted hover:text-haven-text-soft transition-colors mb-6 cursor-pointer"
        aria-label="Go back"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mb-8">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              i <= step ? 'bg-haven-sage' : 'bg-haven-border'
            }`}
          />
        ))}
      </div>

      {/* Step 0: Mood */}
      {step === 0 && (
        <div className="animate-slide-up">
          <h2 className="text-xl font-semibold text-haven-text mb-6 text-center">
            What's closest to how you're feeling right now?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {MOODS.map(mood => (
              <Card
                key={mood.key}
                emoji={mood.emoji}
                label={mood.label}
                selected={session.mood?.key === mood.key}
                onClick={() => handleMoodSelect(mood)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Intensity */}
      {step === 1 && (
        <div className="animate-slide-up">
          <h2 className="text-xl font-semibold text-haven-text mb-2 text-center">
            How strongly are you feeling this?
          </h2>
          {session.mood && (
            <p className="text-center text-haven-text-muted mb-8">
              {session.mood.emoji} {session.mood.label}
            </p>
          )}
          <IntensitySlider
            value={session.intensity}
            onChange={setIntensity}
          />
          <div className="mt-8 flex justify-center">
            <Button onClick={handleIntensityContinue} className="w-full max-w-xs">
              Continue
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Context */}
      {step === 2 && (
        <div className="animate-slide-up">
          <h2 className="text-xl font-semibold text-haven-text mb-6 text-center">
            Is this feeling mostly connected to...
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {CONTEXTS.map(ctx => (
              <Card
                key={ctx.key}
                emoji={ctx.emoji}
                label={ctx.label}
                selected={session.context?.key === ctx.key}
                onClick={() => handleContextSelect(ctx)}
              />
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
