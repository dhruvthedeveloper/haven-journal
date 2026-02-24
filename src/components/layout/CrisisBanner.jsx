export default function CrisisBanner() {
  return (
    <p className="text-xs text-haven-text-muted text-center leading-relaxed mt-4 pb-2">
      Haven Journal is not a substitute for professional mental health support.
      If you're in crisis, please reach out to the{' '}
      <a
        href="https://988lifeline.org"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-haven-text-soft"
      >
        988 Suicide &amp; Crisis Lifeline
      </a>{' '}
      (call or text 988).
    </p>
  );
}
