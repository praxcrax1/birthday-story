export function SoundIcon({ enabled }: { enabled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 9h4l5-4v14l-5-4h-4z" />
      {enabled ? <path d="M16 8q4 4 0 8m2.8-10.7q6.6 6.7 0 13.4" /> : <path d="m17 9 5 6m0-6-5 6" />}
    </svg>
  );
}
