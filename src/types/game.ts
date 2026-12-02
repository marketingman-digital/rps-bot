export type Move = 'Rock' | 'Paper' | 'Scissors';

export type Outcome = 'win' | 'lose' | 'draw';

export type BotStrategy = 'adaptive' | 'counter' | 'random';

export type MatchFormat = 'best-of-5' | 'endless';

export type GameState = 'PLAYING' | 'REVEALING' | 'GAME_OVER';

export interface RoundRecord {
  id: number;
  roundNumber: number;
  playerMove: Move;
  botMove: Move;
  outcome: Outcome;
  strategy: BotStrategy;
  reasoning: string;
  timestamp: string;
}

export interface StrategyOption {
  id: BotStrategy;
  label: string;
  summary: string;
}

export const MOVES: Move[] = ['Rock', 'Paper', 'Scissors'];

export const WIN_TARGET_BEST_OF_5 = 3;

export const COUNTER_MAP: Record<Move, Move> = {
  Rock: 'Paper',
  Paper: 'Scissors',
  Scissors: 'Rock',
};

export const BEATS_MAP: Record<Move, Move> = {
  Rock: 'Scissors',
  Paper: 'Rock',
  Scissors: 'Paper',
};

export const SHORTCUT_MAP: Record<Move, string> = {
  Rock: 'R / 1',
  Paper: 'P / 2',
  Scissors: 'S / 3',
};

export const STRATEGY_OPTIONS: StrategyOption[] = [
  {
    id: 'adaptive',
    label: 'Adaptive AI',
    summary: 'Learns your transition patterns and move frequencies to predict your next throw.',
  },
  {
    id: 'counter',
    label: 'Counter Bot',
    summary: 'Reacts to win-stay / lose-shift psychology based on your previous round result.',
  },
  {
    id: 'random',
    label: 'Fair Random',
    summary: 'Pure uniform 1-in-3 probability with zero pattern tracking.',
  },
];
