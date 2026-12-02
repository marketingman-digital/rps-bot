import { BotStrategy, RoundRecord, STRATEGY_OPTIONS } from '../types/game';

interface HistoryTableProps {
  history: RoundRecord[];
  onClearHistory: () => void;
}

function getStrategyName(id: BotStrategy): string {
  return STRATEGY_OPTIONS.find((s) => s.id === id)?.label ?? id;
}

export function HistoryTable({ history, onClearHistory }: HistoryTableProps) {
  return (
    <section
      id="history"
      aria-label="Match round history"
      className="mx-auto max-w-6xl px-6 pt-4 pb-16"
    >
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-50">
              Round Log
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Every round played this session with simultaneous bot reasoning.
            </p>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Clear Log
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            No rounds recorded yet. Play your first throw in the arena above.
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400">
                  <th className="py-3 pr-4">Round</th>
                  <th className="py-3 pr-4">You</th>
                  <th className="py-3 pr-4">RPS Bot</th>
                  <th className="py-3 pr-4">Result</th>
                  <th className="py-3 pr-4">Mode</th>
                  <th className="py-3">Bot Analysis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {history.slice(0, 15).map((round) => (
                  <tr key={round.id} className="hover:bg-slate-800/30">
                    <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-400">
                      #{round.roundNumber}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-100">
                      {round.playerMove}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-300">
                      {round.botMove}
                    </td>
                    <td className="py-3 pr-4 font-semibold">
                      {round.outcome === 'win' && (
                        <span className="text-emerald-400">Win</span>
                      )}
                      {round.outcome === 'lose' && (
                        <span className="text-rose-400">Loss</span>
                      )}
                      {round.outcome === 'draw' && (
                        <span className="text-amber-300">Draw</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-400 whitespace-nowrap">
                      {getStrategyName(round.strategy)}
                    </td>
                    <td className="py-3 text-xs text-slate-400">
                      {round.reasoning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
