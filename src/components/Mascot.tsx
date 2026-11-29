export function Mascot({ size = 56, mood = 'happy' }: { size?: number; mood?: 'happy' | 'cheer' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Bạn panda mascot">
      <circle cx="32" cy="34" r="30" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <circle cx="22" cy="25" r="9" fill="var(--text)" />
      <circle cx="42" cy="25" r="9" fill="var(--text)" />
      <circle cx="24" cy="22" r="2.6" fill="#fff" />
      <circle cx="44" cy="22" r="2.6" fill="#fff" />
      <ellipse cx="32" cy="40" rx="6" ry="4" fill="var(--text)" />
      {mood === 'cheer'
        ? <path d="M25 47c3 5 11 5 14 0" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
        : <path d="M32 44v2m0 0c-2 3-6 3-7 1m7-1c2 3 6 3 7 1" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />}
      <circle cx="52" cy="15" r="6" fill="var(--primary)" />
    </svg>
  )
}
