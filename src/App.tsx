/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArenaBoard } from './components/ArenaBoard';
import { HistoryTable } from './components/HistoryTable';
import { StrategyAndRules } from './components/StrategyAndRules';
import { TopBar } from './components/TopBar';
import {
  BotStrategy,
  GameState,
  MatchFormat,
  Move,
  RoundRecord,
  WIN_TARGET_BEST_OF_5,
} from './types/game';
import { chooseBotMove, resolveOutcome } from './utils/aiBot';
import { playOutcomeSound, playSelectSound } from './utils/sound';

export default function App() {
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [drawCount, setDrawCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [history, setHistory] = useState<RoundRecord[]>([]);

  const [strategy, setStrategy] = useState<BotStrategy>('adaptive');
  const [matchFormat, setMatchFormat] = useState<MatchFormat>('best-of-5');
  const [gameState, setGameState] = useState<GameState>('PLAYING');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pendingPlayerMove, setPendingPlayerMove] = useState<Move | null>(null);

  const revealTimerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const handleResetMatch = useCallback(() => {
    clearPendingTimer();
    setPlayerScore(0);
    setBotScore(0);
    setDrawCount(0);
    setStreak(0);
    setRoundCount(0);
    setPendingPlayerMove(null);
    setGameState('PLAYING');
  }, [clearPendingTimer]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const handleChangeFormat = useCallback(
    (nextFormat: MatchFormat) => {
      if (nextFormat === matchFormat) return;
      clearPendingTimer();
      setMatchFormat(nextFormat);
      setPlayerScore(0);
      setBotScore(0);
      setDrawCount(0);
      setStreak(0);
      setRoundCount(0);
      setPendingPlayerMove(null);
      setGameState('PLAYING');
    },
    [clearPendingTimer, matchFormat]
  );

  const handlePlayMove = useCallback(
    (playerMove: Move) => {
      if (gameState !== 'PLAYING') return;

      playSelectSound(soundEnabled);
      setPendingPlayerMove(playerMove);
      setGameState('REVEALING');

      // Bot locks decision synchronously based only on prior history
      const decision = chooseBotMove(strategy, history);
      const outcome = resolveOutcome(playerMove, decision.move);

      clearPendingTimer();
      revealTimerRef.current = window.setTimeout(() => {
        const nextRoundNumber = roundCount + 1;
        const newRecord: RoundRecord = {
          id: Date.now(),
          roundNumber: nextRoundNumber,
          playerMove,
          botMove: decision.move,
          outcome,
          strategy,
          reasoning: decision.reasoning,
          timestamp: new Date().toLocaleTimeString(),
        };

        const nextPlayerScore =
          outcome === 'win' ? playerScore + 1 : playerScore;
        const nextBotScore = outcome === 'lose' ? botScore + 1 : botScore;

        setPlayerScore(nextPlayerScore);
        setBotScore(nextBotScore);
        if (outcome === 'draw') {
          setDrawCount((d) => d + 1);
          setStreak(0);
        } else if (outcome === 'win') {
          setStreak((s) => (s > 0 ? s + 1 : 1));
        } else {
          setStreak((s) => (s < 0 ? s - 1 : -1));
        }

        setRoundCount(nextRoundNumber);
        setHistory((prev) => [newRecord, ...prev]);
        setPendingPlayerMove(null);

        playOutcomeSound(outcome, soundEnabled);

        if (
          matchFormat === 'best-of-5' &&
          (nextPlayerScore >= WIN_TARGET_BEST_OF_5 ||
            nextBotScore >= WIN_TARGET_BEST_OF_5)
        ) {
          setGameState('GAME_OVER');
        } else {
          setGameState('PLAYING');
        }
        revealTimerRef.current = null;
      }, 280);
    },
    [
      botScore,
      clearPendingTimer,
      gameState,
      history,
      matchFormat,
      playerScore,
      roundCount,
      soundEnabled,
      strategy,
    ]
  );

  // Keyboard shortcuts: R/1 = Rock, P/2 = Paper, S/3 = Scissors, Space = Reset
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === 'r' || key === '1') {
        handlePlayMove('Rock');
      } else if (key === 'p' || key === '2') {
        handlePlayMove('Paper');
      } else if (key === 's' || key === '3') {
        handlePlayMove('Scissors');
      } else if (key === ' ') {
        event.preventDefault();
        handleResetMatch();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePlayMove, handleResetMatch]);

  const lastRound = roundCount > 0 && history.length > 0 ? history[0] : null;

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      <TopBar onNewMatch={handleResetMatch} />

      <main className="flex-1">
        <ArenaBoard
          playerScore={playerScore}
          botScore={botScore}
          drawCount={drawCount}
          streak={streak}
          gameState={gameState}
          matchFormat={matchFormat}
          strategy={strategy}
          soundEnabled={soundEnabled}
          pendingPlayerMove={pendingPlayerMove}
          lastRound={lastRound}
          roundCount={roundCount}
          onPlayMove={handlePlayMove}
          onResetMatch={handleResetMatch}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onChangeFormat={handleChangeFormat}
        />

        <StrategyAndRules
          strategy={strategy}
          onSelectStrategy={setStrategy}
        />

        <HistoryTable
          history={history}
          onClearHistory={handleClearHistory}
        />
      </main>

      <footer className="border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-slate-500 sm:flex-row">
          <span>RPS Bot — Rock Paper Scissors with AI Play</span>
          <a
            href="#arena"
            className="hover:text-slate-300 transition-colors"
          >
            Back to Arena
          </a>
        </div>
      </footer>
    </div>
  );
}
