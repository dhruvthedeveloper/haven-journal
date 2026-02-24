export default function Spinner() {
  return (
    <div className="flex flex-col items-center gap-4 py-12" role="status" aria-label="Loading">
      <div className="w-8 h-8 border-2 border-haven-border border-t-haven-sage rounded-full animate-spin" />
      <p className="text-sm text-haven-text-muted">Crafting your prompt...</p>
    </div>
  );
}
