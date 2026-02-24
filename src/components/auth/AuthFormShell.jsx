import PageShell from '../layout/PageShell';
import CrisisBanner from '../layout/CrisisBanner';

export default function AuthFormShell({ children }) {
  return (
    <PageShell className="flex flex-col text-center">
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold text-haven-text tracking-tight">
            Haven Journal
          </h1>
          <p className="text-haven-text-soft text-lg">
            A gentle space to start your journaling practice
          </p>
        </div>
        {children}
      </div>
      <div className="flex-shrink-0">
        <CrisisBanner />
      </div>
    </PageShell>
  );
}
