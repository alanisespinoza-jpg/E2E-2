interface CompleteButtonProps {
  onComplete: () => void;
  loading: boolean;
}

export default function CompleteButton({ onComplete, loading }: CompleteButtonProps) {
  return (
    <button
      onClick={onComplete}
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
      style={{ backgroundColor: '#294F11', color: '#D2F2CC' }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2F2CC" strokeWidth="2" strokeLinecap="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
      {loading ? 'Completando...' : 'Completar viaje'}
    </button>
  );
}
