import { useState } from 'react';
import { Move } from '../types/game';

const TOKEN_IMAGES: Record<Move, string> = {
  Rock: '/src/assets/images/rps_token_rock_1796204713717.jpg',
  Paper: '/src/assets/images/rps_token_paper_1796204714737.jpg',
  Scissors: '/src/assets/images/rps_token_scissors_1796204712458.jpg',
};

interface TokenArtworkProps {
  move: Move;
  className?: string;
}

function FallbackVectorToken({ move }: { move: Move }) {
  if (move === 'Rock') {
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10 text-amber-400" fill="none">
        <path
          d="M20 26C20 21 24 18 29 18H36C41 18 44 21 44 26V38C44 43 40 46 34 46H28C23 46 20 42 20 37V26Z"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path d="M26 24V34M32 23V34M38 25V34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (move === 'Paper') {
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10 text-slate-100" fill="none">
        <rect x="18" y="14" width="28" height="36" rx="4" stroke="currentColor" strokeWidth="2.5" />
        <path d="M25 24H39M25 32H39M25 40H33" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 text-amber-300" fill="none">
      <circle cx="22" cy="42" r="6" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="42" cy="42" r="6" stroke="currentColor" strokeWidth="2.5" />
      <path d="M26 37L42 16M38 37L22 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function TokenArtwork({ move, className = '' }: TokenArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-900 ${className}`}
        aria-label={`${move} token illustration`}
      >
        <FallbackVectorToken move={move} />
      </div>
    );
  }

  return (
    <img
      src={TOKEN_IMAGES[move]}
      alt={`${move} game token`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
