import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJournal } from '../context/JournalContext';
import PageShell from '../components/layout/PageShell';
import CrisisBanner from '../components/layout/CrisisBanner';
import Button from '../components/ui/Button';

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { entries, resetSession } = useJournal();

  const handleStart = () => {
    resetSession();
    navigate('/check-in');
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch {
      // sign out clears local session even if network fails
    }
  };

  return (
    <PageShell className="flex flex-col text-center">
      {/* Top bar with user email + logout */}
      <div className="flex items-center justify-end -mt-2 mb-2">
        <div className="flex items-center gap-2 text-xs text-haven-text-muted">
          <span className="truncate max-w-[180px]">{user?.email}</span>
          <button
            onClick={handleLogout}
            className="text-haven-text-muted hover:text-haven-text-soft underline transition-colors cursor-pointer"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold text-haven-text tracking-tight">
            Haven Journal
          </h1>
          <p className="text-haven-text-soft text-lg">
            A gentle space to start your journaling practice
          </p>
        </div>

        <div className="space-y-3 w-full max-w-xs mt-4">
          <Button onClick={handleStart} className="w-full text-base">
            How are you feeling today?
          </Button>
          {entries.length > 0 && (
            <Button
              variant="ghost"
              onClick={() => navigate('/entries')}
              className="w-full"
            >
              View past entries ({entries.length})
            </Button>
          )}
        </div>
      </div>

      <div className="flex-shrink-0">
        <CrisisBanner />
      </div>
    </PageShell>
  );
}
