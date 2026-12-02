import { useState } from 'react';
import { BotStrategy, STRATEGY_OPTIONS } from '../types/game';

interface StrategyAndRulesProps {
  strategy: BotStrategy;
  onSelectStrategy: (strategy: BotStrategy) => void;
}

const BANNER_IMAGE = '/src/assets/images/rps_social_banner_1796204714451.jpg';

export function StrategyAndRules({
  strategy,
  onSelectStrategy,
}: StrategyAndRulesProps) {
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="strategy"
      aria-label="Bot strategy and game rules"
      className="mx-auto max-w-6xl px-6 py-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left: AI Strategy Selector */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50">
              AI Bot Strategy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              RPS Bot locks its move before reading your current click. Choose
              how the bot analyzes your prior rounds.
            </p>

            <div
              role="radiogroup"
              aria-label="Select AI bot strategy"
              className="mt-6 space-y-3"
            >
              {STRATEGY_OPTIONS.map((option) => {
                const active = strategy === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectStrategy(option.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      active
                        ? 'border-amber-500/70 bg-slate-800/80'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-base font-semibold text-slate-100">
                        {option.label}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          active ? 'text-amber-400' : 'text-slate-500'
                        }`}
                      >
                        {active ? 'Active' : 'Select'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {option.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Editorial Key Art & Rules Breakdown */}
        <div
          id="rules"
          className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 lg:col-span-6"
        >
          <div className="relative h-56 w-full overflow-hidden bg-slate-950 sm:h-64">
            {!bannerError ? (
              <img
                src={BANNER_IMAGE}
                alt="Sculpted stone fist, folded paper, and brushed steel shears on a dark slate arena"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 text-center">
                <span className="font-display text-lg font-semibold text-slate-300">
                  Rock · Paper · Scissors
                </span>
              </div>
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-6 right-6">
              <h2 className="font-display text-2xl font-bold text-slate-50">
                Arena Rules
              </h2>
            </div>
          </div>

          <div className="flex-1 p-6">
            <dl className="divide-y divide-slate-800/80 text-sm">
              <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                <dt className="font-semibold text-slate-100">Rock</dt>
                <dd className="text-slate-400">
                  Crushes Scissors · Covered by Paper
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-100">Paper</dt>
                <dd className="text-slate-400">
                  Covers Rock · Cut by Scissors
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-100">Scissors</dt>
                <dd className="text-slate-400">
                  Cuts Paper · Crushed by Rock
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                <dt className="font-semibold text-slate-100">Keyboard Play</dt>
                <dd className="font-mono text-xs text-slate-400">
                  R / 1 · P / 2 · S / 3 · Space to Reset
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
