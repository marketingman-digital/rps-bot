import {
  CheckCircle2,
  Cpu,
  Equal,
  RotateCcw,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  BEATS_MAP,
  BotStrategy,
  GameState,
  MatchFormat,
  Move,
  MOVES,
  RoundRecord,
  SHORTCUT_MAP,
  STRATEGY_OPTIONS,
  WIN_TARGET_BEST_OF_5,
} from '../types/game';
import { TokenArtwork } from './TokenArtwork';

interface ArenaBoardProps {
  playerScore: number;
  botScore: number;
  drawCount: number;
  streak: number;
  gameState: GameState;
  matchFormat: MatchFormat;
  strategy: BotStrategy;
  soundEnabled: boolean;
  pendingPlayerMove: Move | null;
  lastRound: RoundRecord | null;
  roundCount: number;
  onPlayMove: (move: Move) => void;
  onResetMatch: () => void;
  onToggleSound: () => void;
  onChangeFormat: (format: MatchFormat) => void;
}

export function ArenaBoard({
  playerScore,
  botScore,
  drawCount,
  streak,
  gameState,
  matchFormat,
  strategy,
  soundEnabled,
  pendingPlayerMove,
  lastRound,
  roundCount,
  onPlayMove,
  onResetMatch,
  onToggleSound,
  onChangeFormat,
}: ArenaBoardProps) {
  const strategyLabel =
    STRATEGY_OPTIONS.find((s) => s.id === strategy)?.label ?? 'Adaptive AI';

  const isRevealing = gameState === 'REVEALING';
  const isGameOver = gameState === 'GAME_OVER';
  const playerWonMatch =
    isGameOver && playerScore >= WIN_TARGET_BEST_OF_5;

  const activePlayerMove = isRevealing
    ? pendingPlayerMove
    : lastRound?.playerMove ?? null;
  const activeBotMove = isRevealing ? null : lastRound?.botMove ?? null;

  const totalDecided = playerScore + botScore;
  const winRate =
    totalDecided > 0 ? Math.round((playerScore / totalDecided) * 100) : 0;

  return (
    <section
      id="arena"
      aria-label="Rock Paper Scissors AI Arena"
      className="mx-auto max-w-6xl px-6 pt-8 pb-10"
    >
      {/* Hero Headline & Workspace Toolbar */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-medium text-amber-400">
            Rock Paper Scissors with AI Play
          </p>
          <h1
            className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Outsmart the Rock Paper Scissors Bot
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Select your throw below or use keyboard keys R, P, S. Switch between{' '}
            {strategyLabel} and classic rules at any time.
          </p>
        </div>

        {/* Workspace Mode & Audio Controls */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Match format"
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-1"
          >
            <button
              type="button"
              onClick={() => onChangeFormat('best-of-5')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                matchFormat === 'best-of-5'
                  ? 'bg-slate-800 text-amber-300'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Best of 5
            </button>
            <button
              type="button"
              onClick={() => onChangeFormat('endless')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                matchFormat === 'endless'
                  ? 'bg-slate-800 text-amber-300'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Endless
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={onResetMatch}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <RotateCcw className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>Reset Score</span>
          </button>
        </div>
      </div>

      {/* Main Arena Surface (Single-Elevation Depth) */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-8">
        {/* Top HUD Strip: Scoreboard & Unboxed Metadata */}
        <div className="flex flex-col gap-6 border-b border-slate-800/90 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-8 sm:gap-12">
            <div>
              <div className="text-xs font-medium tracking-wider text-slate-400">
                You
              </div>
              <div className="mt-1 font-mono text-4xl font-bold tabular-nums text-slate-50 sm:text-5xl">
                {playerScore}
              </div>
            </div>

            <div className="h-10 w-px bg-slate-800" aria-hidden="true" />

            <div>
              <div className="text-xs font-medium tracking-wider text-slate-400">
                RPS Bot
              </div>
              <div className="mt-1 font-mono text-4xl font-bold tabular-nums text-slate-50 sm:text-5xl">
                {botScore}
              </div>
            </div>

            <div className="h-10 w-px bg-slate-800 hidden sm:block" aria-hidden="true" />

            <div className="hidden sm:block">
              <div className="text-xs font-medium tracking-wider text-slate-400">
                Draws
              </div>
              <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-300">
                {drawCount}
              </div>
            </div>
          </div>

          {/* Unboxed Clean Typographic Metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400 font-mono tabular-nums">
            <span>Round {roundCount}</span>
            <span aria-hidden="true">·</span>
            <span>
              {matchFormat === 'best-of-5'
                ? `First to ${WIN_TARGET_BEST_OF_5}`
                : 'Endless Play'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-slate-300">{strategyLabel}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                streak > 0
                  ? 'text-emerald-400'
                  : streak < 0
                    ? 'text-rose-400'
                    : 'text-slate-400'
              }
            >
              {streak > 0
                ? `Win Streak ${streak}`
                : streak < 0
                  ? `Bot Streak ${Math.abs(streak)}`
                  : 'Even Streak'}
            </span>
          </div>
        </div>

        {/* Center Duel Stage */}
        <div className="relative py-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
            {/* Player Side */}
            <div className="flex flex-col items-center text-center">
              <span className="mb-3 text-xs font-semibold tracking-wide text-slate-400">
                Your Throw
              </span>
              <div
                className={`flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border transition-transform duration-200 ${
                  activePlayerMove
                    ? 'border-amber-500/50 bg-slate-950 scale-100'
                    : 'border-slate-800 bg-slate-950/60'
                }`}
              >
                {activePlayerMove ? (
                  <TokenArtwork
                    move={activePlayerMove}
                    className="h-full w-full"
                  />
                ) : (
                  <Swords className="h-9 w-9 text-slate-600" aria-hidden="true" />
                )}
              </div>
              <span className="mt-3 font-display text-lg font-semibold text-slate-100">
                {activePlayerMove ?? 'Waiting'}
              </span>
            </div>

            {/* Outcome Center Callout */}
            <div className="flex flex-col items-center justify-center text-center px-2">
              {isRevealing ? (
                <div className="space-y-2 transition-opacity duration-150">
                  <Cpu
                    className="mx-auto h-7 w-7 text-amber-400 animate-spin"
                    aria-hidden="true"
                  />
                  <p className="font-display text-xl font-semibold text-slate-100">
                    Bot Evaluating...
                  </p>
                  <p className="text-sm text-slate-400">
                    Locking simultaneous throw
                  </p>
                </div>
              ) : lastRound ? (
                <div className="space-y-2.5 transition-opacity duration-150">
                  <div className="flex items-center justify-center gap-2">
                    {lastRound.outcome === 'win' && (
                      <>
                        <CheckCircle2
                          className="h-6 w-6 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="font-display text-2xl font-bold text-emerald-400">
                          You Win Round {lastRound.roundNumber}
                        </span>
                      </>
                    )}
                    {lastRound.outcome === 'lose' && (
                      <>
                        <XCircle
                          className="h-6 w-6 text-rose-400"
                          aria-hidden="true"
                        />
                        <span className="font-display text-2xl font-bold text-rose-400">
                          Bot Wins Round {lastRound.roundNumber}
                        </span>
                      </>
                    )}
                    {lastRound.outcome === 'draw' && (
                      <>
                        <Equal
                          className="h-6 w-6 text-amber-400"
                          aria-hidden="true"
                        />
                        <span className="font-display text-2xl font-bold text-amber-300">
                          Round {lastRound.roundNumber} Draw
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-sm font-medium text-slate-200">
                    {lastRound.playerMove} vs {lastRound.botMove}
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-slate-400">
                    {lastRound.reasoning}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-display text-2xl font-semibold text-slate-100">
                    Make Your Move
                  </p>
                  <p className="max-w-xs text-sm text-slate-400">
                    Pick Rock, Paper, or Scissors below to begin the duel.
                  </p>
                </div>
              )}
            </div>

            {/* Bot Side */}
            <div className="flex flex-col items-center text-center">
              <span className="mb-3 text-xs font-semibold tracking-wide text-slate-400">
                Bot Throw
              </span>
              <div
                className={`flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border transition-transform duration-200 ${
                  activeBotMove
                    ? 'border-slate-700 bg-slate-950 scale-100'
                    : 'border-slate-800 bg-slate-950/60'
                }`}
              >
                {activeBotMove ? (
                  <TokenArtwork
                    move={activeBotMove}
                    className="h-full w-full"
                  />
                ) : (
                  <Cpu
                    className={`h-9 w-9 ${
                      isRevealing ? 'text-amber-400' : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="mt-3 font-display text-lg font-semibold text-slate-100">
                {isRevealing ? 'Thinking...' : activeBotMove ?? 'Ready'}
              </span>
            </div>
          </div>

          {/* Best-of-5 Victory / Defeat Summary Panel */}
          {isGameOver && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-amber-500/40 bg-slate-950/90 p-5 sm:flex-row"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-50">
                    {playerWonMatch
                      ? 'Match Victory — You Beat RPS Bot'
                      : 'Match Complete — RPS Bot Takes the Set'}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-400 font-mono tabular-nums">
                    Final {playerScore}–{botScore} ({drawCount} draws · {winRate}%
                    win rate)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onResetMatch}
                className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Action Deck: 3 Tactile Choice Buttons */}
        <div className="border-t border-slate-800/90 pt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {MOVES.map((move) => {
              const disabled = isRevealing || isGameOver;
              const isSelected = activePlayerMove === move;

              return (
                <button
                  key={move}
                  type="button"
                  disabled={disabled}
                  onClick={() => onPlayMove(move)}
                  aria-label={`Play ${move} (Shortcut ${SHORTCUT_MAP[move]})`}
                  className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isSelected
                      ? 'border-amber-500/70 bg-slate-800/90'
                      : 'border-slate-800 bg-slate-950/70 hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-slate-800/60 active:translate-y-0'
                  }`}
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
                    <TokenArtwork move={move} className="h-full w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-semibold text-slate-50 group-hover:text-amber-300 transition-colors">
                        {move}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {SHORTCUT_MAP[move]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Beats {BEATS_MAP[move]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
