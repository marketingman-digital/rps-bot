import {
  BEATS_MAP,
  BotStrategy,
  COUNTER_MAP,
  Move,
  MOVES,
  Outcome,
  RoundRecord,
} from '../types/game';

export function resolveOutcome(playerMove: Move, botMove: Move): Outcome {
  if (playerMove === botMove) return 'draw';
  if (BEATS_MAP[playerMove] === botMove) return 'win';
  return 'lose';
}

function pickRandomMove(): Move {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

export interface BotDecision {
  move: Move;
  reasoning: string;
}

/**
 * Selects the bot's move BEFORE seeing the player's current throw,
 * ensuring fair simultaneous play based only on past rounds.
 */
export function chooseBotMove(
  strategy: BotStrategy,
  history: RoundRecord[]
): BotDecision {
  if (strategy === 'random' || history.length === 0) {
    return {
      move: pickRandomMove(),
      reasoning:
        history.length === 0
          ? 'Opening throw selected uniformly at random.'
          : 'Uniform 1-in-3 probability throw.',
    };
  }

  const lastRound = history[0]; // history is stored newest-first

  if (strategy === 'counter') {
    if (lastRound.outcome === 'win') {
      // Players often repeat a winning move (win-stay)
      const predicted = lastRound.playerMove;
      return {
        move: COUNTER_MAP[predicted],
        reasoning: `Predicted you would repeat ${predicted} after winning the last round.`,
      };
    }
    if (lastRound.outcome === 'lose') {
      // Players often shift to what would have beaten the bot's last move
      const predicted = COUNTER_MAP[lastRound.botMove];
      return {
        move: COUNTER_MAP[predicted],
        reasoning: `Predicted a shift toward ${predicted} to counter the previous throw.`,
      };
    }
    // After a draw, players frequently rotate forward
    const predicted = COUNTER_MAP[lastRound.playerMove];
    return {
      move: COUNTER_MAP[predicted],
      reasoning: `Anticipated a rotation to ${predicted} following a draw.`,
    };
  }

  // Adaptive AI: Markov 1-step transition table + overall frequency bias
  const transitions: Record<Move, Record<Move, number>> = {
    Rock: { Rock: 0, Paper: 0, Scissors: 0 },
    Paper: { Rock: 0, Paper: 0, Scissors: 0 },
    Scissors: { Rock: 0, Paper: 0, Scissors: 0 },
  };
  const totals: Record<Move, number> = { Rock: 0, Paper: 0, Scissors: 0 };

  // Iterate chronologically (oldest to newest)
  const chronological = [...history].reverse();
  for (let i = 0; i < chronological.length; i++) {
    const move = chronological[i].playerMove;
    totals[move] += 1;
    if (i > 0) {
      const prevMove = chronological[i - 1].playerMove;
      transitions[prevMove][move] += 1;
    }
  }

  const prevCounts = transitions[lastRound.playerMove];
  const prevTotal =
    prevCounts.Rock + prevCounts.Paper + prevCounts.Scissors;

  if (prevTotal >= 2) {
    let bestPredicted: Move = 'Rock';
    let bestScore = -1;
    for (const candidate of MOVES) {
      if (prevCounts[candidate] > bestScore) {
        bestScore = prevCounts[candidate];
        bestPredicted = candidate;
      }
    }

    // Check if there is a clear dominant transition
    const ties = MOVES.filter((m) => prevCounts[m] === bestScore);
    if (ties.length === 1 && bestScore / prevTotal >= 0.45) {
      return {
        move: COUNTER_MAP[bestPredicted],
        reasoning: `Detected a ${Math.round((bestScore / prevTotal) * 100)}% tendency to throw ${bestPredicted} after ${lastRound.playerMove}.`,
      };
    }
  }

  // Fall back to overall frequency bias if enough rounds exist
  if (history.length >= 3) {
    let mostFrequent: Move = 'Rock';
    let highestCount = -1;
    for (const candidate of MOVES) {
      if (totals[candidate] > highestCount) {
        highestCount = totals[candidate];
        mostFrequent = candidate;
      }
    }
    const share = highestCount / history.length;
    if (share >= 0.42) {
      return {
        move: COUNTER_MAP[mostFrequent],
        reasoning: `Countered your ${Math.round(share * 100)}% overall preference for ${mostFrequent}.`,
      };
    }
  }

  return {
    move: pickRandomMove(),
    reasoning: 'No strong habit detected yet; mixed with a balanced random throw.',
  };
}
