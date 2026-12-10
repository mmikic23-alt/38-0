"use client";

import { useRef, useState } from "react";
import ArenaBackdrop from "@/components/ArenaBackdrop";
import Brand from "@/components/Brand";
import { CLUB_THEME, POSITIONS } from "@/data/players";
import {
  buildShareText,
  type GameResult,
  type Roster,
  type SeasonResult,
} from "@/lib/simulate";

interface ResultScreenProps {
  roster: Roster;
  result: SeasonResult;
  onNewRun: () => void;
  onResimulate: () => void;
}

function clampPercentage(value: number, min: number, max: number): number {
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

function MetricsBar({
  label,
  value,
  max,
  suffix,
  color,
}: {
  label: string;
  value: number;
  max: number;
  suffix?: string;
  color: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-mist/70">
          {label}
        </span>
        <span className="font-mono text-[10px] font-bold text-white">
          {value}
          {suffix}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${clampPercentage(value, 0, max)}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function GameRow({ game, postseason = false }: { game: GameResult; postseason?: boolean }) {
  return (
    <div
      className={`group grid gap-2 border-b border-white/[0.06] px-3 py-3 transition last:border-b-0 hover:bg-white/[0.022] sm:grid-cols-[58px_minmax(0,1fr)_auto] sm:items-center sm:gap-3 sm:px-4 ${
        postseason ? "bg-arena-orange/[0.035]" : ""
      }`}
    >
      <div className="flex items-center gap-2 sm:block">
        <div
          className={`grid h-7 w-7 place-items-center rounded-md font-mono text-[10px] font-black ${
            game.win
              ? "bg-arena-lime/15 text-arena-lime"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {game.win ? "W" : "L"}
        </div>
        <div className="font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/40 sm:mt-1">
          {postseason
            ? game.stage === "final"
              ? "Final"
              : "Semi"
            : `Game ${String(game.gameNumber).padStart(2, "0")}`}
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-arena-mist/50">
            {game.home ? "vs" : "@"}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: game.opponentAccent }}
          />
          <span className="text-xs font-bold text-white">{game.opponent}</span>
          <span className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/50">
            {game.record}
          </span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-arena-mist/60">
          {game.highlight}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.1em]">
          <span className="text-arena-orange/80">{game.performer}</span>
          <span className="text-arena-mist/30">·</span>
          <span className="text-arena-mist/45">{game.performerLine}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/30 sm:hidden">
          Final
        </div>
        <div
          className={`font-mono text-base font-black tracking-tight ${
            game.win ? "text-white" : "text-arena-mist/55"
          }`}
        >
          {game.teamScore}
          <span className="mx-1 text-arena-mist/30">-</span>
          {game.opponentScore}
        </div>
      </div>
    </div>
  );
}

export default function ResultScreen({
  roster,
  result,
  onNewRun,
  onResimulate,
}: ResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  const finalFourLabel = result.champion
    ? "CHAMPIONS"
    : result.finalFourGames.length === 2
      ? "FINALISTS"
      : "SEMIFINALISTS";

  const finalFourRecord = `${result.finalFourWins}-${result.finalFourLosses}`;

  async function copyResult() {
    const text = buildShareText(roster, result);

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-arena-black pb-16">
      <ArenaBackdrop intensity="soft" />

      <header className="relative z-20 border-b border-white/[0.07] bg-arena-black/55 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Brand compact />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyResult}
              className="rounded-full border border-arena-orange/30 bg-arena-orange/10 px-4 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-orange transition hover:bg-arena-orange/20"
            >
              {copied ? "Copied" : "Copy result"}
            </button>
            <button
              type="button"
              onClick={onNewRun}
              className="rounded-full border border-white/10 px-4 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-mist transition hover:border-white/25 hover:text-white"
            >
              New run
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <section
          className={`relative overflow-hidden rounded-[1.75rem] border p-5 sm:p-8 ${
            result.perfectRegularSeason
              ? "border-arena-lime/25 bg-gradient-to-br from-arena-lime/[0.09] via-[#0b1418] to-[#070d12] glow-lime"
              : "border-white/10 bg-gradient-to-br from-[#111d26] via-[#0b1418] to-[#070d12]"
          }`}
        >
          <div className="absolute inset-0 diagonal-stripes opacity-[0.14]" />
          <div
            className={`absolute -right-32 -top-32 h-96 w-96 rounded-full blur-3xl ${
              result.perfectRegularSeason ? "bg-arena-lime/[0.08]" : "bg-arena-orange/[0.06]"
            }`}
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.2em] ${
                    result.perfectRegularSeason
                      ? "border-arena-lime/30 bg-arena-lime/10 text-arena-lime"
                      : "border-arena-orange/30 bg-arena-orange/10 text-arena-orange"
                  }`}
                >
                  {result.perfectRegularSeason ? "Perfect regular season" : "Season complete"}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-arena-mist">
                  Grade {result.profile.grade}
                </span>
                {result.champion && (
                  <span className="rounded-full border border-arena-orange/30 bg-arena-orange/10 px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-orange">
                    EuroLeague champions
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-4xl uppercase leading-[0.92] tracking-wide text-white sm:text-6xl">
                {result.headline}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-arena-mist sm:text-base">
                {result.subheadline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyResult}
                  className="group flex items-center gap-2.5 rounded-full bg-arena-orange px-5 py-3 font-mono text-[9px] font-black uppercase tracking-[0.16em] text-arena-black transition hover:bg-[#ff814b]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                  </svg>
                  {copied ? "Result copied" : "Copy result"}
                </button>
                <button
                  type="button"
                  onClick={onResimulate}
                  className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-arena-mist transition hover:border-white/25 hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M20 11a8 8 0 1 0-2.35 5.65" strokeLinecap="round" />
                    <path d="M20 4v7h-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Simulate again
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#060c11]/75 p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                  Regular season
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[7px] font-bold uppercase tracking-[0.14em] ${
                    result.perfectRegularSeason
                      ? "bg-arena-lime/10 text-arena-lime"
                      : "bg-white/[0.04] text-arena-mist/60"
                  }`}
                >
                  Target 38-0
                </span>
              </div>

              <div className="py-3">
                <div
                  className={`font-display text-[6.2rem] leading-[0.82] tracking-[-0.01em] sm:text-[8rem] ${
                    result.perfectRegularSeason ? "text-arena-lime text-glow-lime" : "text-white"
                  }`}
                >
                  {result.regularWins}
                  <span className="mx-1 text-arena-mist/25">-</span>
                  {result.regularLosses}
                </div>
                <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-arena-mist/50">
                  {result.perfectRegularSeason
                    ? "38 games · 38 wins · immortal"
                    : "38 games · the perfect dream slipped away"}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                <div>
                  <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/45">
                    Final Four
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-arena-orange">
                    {finalFourLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[8px] text-arena-mist/45">
                    {finalFourRecord}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/45">
                    Overall
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-white">
                    {result.overallWins}-{result.overallLosses}
                  </div>
                  <div className="mt-0.5 font-mono text-[8px] text-arena-mist/45">
                    all games
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/45">
                    Team power
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-arena-ice">
                    {result.profile.power}
                  </div>
                  <div className="mt-0.5 font-mono text-[8px] text-arena-mist/45">
                    grade {result.profile.grade}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-orange">
                  Season MVP
                </div>
                <div className="mt-1 font-display text-2xl uppercase tracking-wide">
                  The engine
                </div>
              </div>
              <div className="rounded-full border border-arena-orange/20 bg-arena-orange/10 px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-orange">
                {result.mvp.position}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div
                className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl font-display text-2xl text-arena-black"
                style={{
                  background: `linear-gradient(145deg, ${
                    CLUB_THEME[result.mvp.club].accent
                  }, ${CLUB_THEME[result.mvp.club].secondary})`,
                }}
              >
                <div className="absolute inset-0 diagonal-stripes opacity-20" />
                <span className="relative">
                  {result.mvp.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              </div>
              <div className="min-w-0">
                <div className="truncate font-display text-3xl uppercase leading-none tracking-wide text-white">
                  {result.mvp.name}
                </div>
                <div className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/55">
                  {result.mvp.club} · {result.mvp.era}
                </div>
                <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-arena-orange/80">
                  {result.mvp.archetype}
                </div>
              </div>
            </div>

            <div className="stat-grid mt-4 gap-1.5">
              {[
                { label: "PIR", value: result.mvp.pir.toFixed(1) },
                { label: "PPG", value: result.mvp.ppg.toFixed(1) },
                { label: "RPG", value: result.mvp.rpg.toFixed(1) },
                { label: "APG", value: result.mvp.apg.toFixed(1) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.025] py-2.5 text-center"
                >
                  <div className="font-mono text-sm font-bold text-white">{stat.value}</div>
                  <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/45">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.12em] text-arena-mist/55">
              {result.mvpLine}
            </div>
          </div>

          <div className="panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                  Team DNA
                </div>
                <div className="mt-1 font-display text-2xl uppercase tracking-wide">
                  Why it worked
                </div>
              </div>
              <div className="font-display text-4xl text-arena-orange/70">
                {result.profile.grade}
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <MetricsBar
                label="Power"
                value={result.profile.power}
                max={110}
                color="#ff6b2c"
              />
              <MetricsBar
                label="Balance"
                value={result.profile.balance}
                max={20}
                suffix="/20"
                color="#9fe8ff"
              />
              <MetricsBar
                label="Chemistry"
                value={result.profile.chemistry}
                max={20}
                suffix="/20"
                color="#c8ff4d"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: "Avg PIR", value: result.profile.averagePir.toFixed(1) },
                { label: "Team PPG", value: result.profile.totalPpg.toFixed(1) },
                { label: "Team RPG", value: result.profile.totalRpg.toFixed(1) },
                { label: "Team APG", value: result.profile.totalApg.toFixed(1) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2 py-2.5 text-center"
                >
                  <div className="font-mono text-sm font-bold text-white">{stat.value}</div>
                  <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.13em] text-arena-mist/45">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-white/[0.08] pt-3">
              <div className="grid grid-cols-5 gap-1.5">
                {POSITIONS.map((position) => {
                  const player = roster[position];
                  const theme = CLUB_THEME[player.club];
                  return (
                    <div key={position} className="min-w-0 text-center">
                      <div
                        className="mx-auto grid h-7 w-7 place-items-center rounded-md font-mono text-[8px] font-black text-arena-black"
                        style={{ backgroundColor: theme.accent }}
                      >
                        {position}
                      </div>
                      <div className="mt-1.5 truncate font-mono text-[7px] uppercase tracking-[0.08em] text-arena-mist/60">
                        {player.name.split(" ").slice(-1)[0]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-4">
          <div className="mb-3 flex items-end justify-between px-1">
            <div>
              <div className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-arena-orange">
                Final Four
              </div>
              <h2 className="mt-1 font-display text-3xl uppercase tracking-wide">
                Two games for immortality
              </h2>
            </div>
            <div
              className={`rounded-full border px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] ${
                result.champion
                  ? "border-arena-lime/25 bg-arena-lime/10 text-arena-lime"
                  : "border-white/10 bg-white/[0.025] text-arena-mist"
              }`}
            >
              {result.champion ? "Champions" : finalFourLabel}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {result.finalFourGames.map((game) => (
              <div
                key={game.id}
                className={`relative overflow-hidden rounded-2xl border p-4 ${
                  game.win
                    ? "border-arena-lime/20 bg-gradient-to-br from-arena-lime/[0.07] to-transparent"
                    : "border-red-500/20 bg-gradient-to-br from-red-500/[0.07] to-transparent"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-arena-mist/60">
                    {game.stage === "final" ? "Championship game" : "Semifinal"}
                  </span>
                  <span
                    className={`rounded-md px-2 py-1 font-mono text-[8px] font-black ${
                      game.win
                        ? "bg-arena-lime/15 text-arena-lime"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {game.win ? "WIN" : "LOSS"}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/45">
                      {game.home ? "vs" : "@"} {game.opponent}
                    </div>
                    <div className="mt-1 font-display text-3xl uppercase leading-none tracking-wide text-white">
                      Dream Five
                    </div>
                  </div>
                  <div className="font-mono text-2xl font-black tracking-tight text-white">
                    {game.teamScore}
                    <span className="mx-1 text-arena-mist/25">-</span>
                    {game.opponentScore}
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-arena-mist/65">
                  {game.highlight}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <div className="mb-3 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-arena-mist/60">
                Game by game
              </div>
              <h2 className="mt-1 font-display text-3xl uppercase tracking-wide">
                The 38-game run
              </h2>
            </div>
            <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/45">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-arena-lime" /> Win
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> Loss
              </span>
            </div>
          </div>

          <div className="panel max-h-[720px] overflow-y-auto rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0d151c]/95 px-4 py-2.5 backdrop-blur-xl">
              <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                Regular season
              </span>
              <span className="font-mono text-[9px] font-bold text-arena-orange">
                {result.regularWins}-{result.regularLosses}
              </span>
            </div>
            {result.regularGames.map((game) => (
              <GameRow key={game.id} game={game} />
            ))}
          </div>
        </section>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 sm:flex-row">
          <div>
            <div className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-arena-orange">
              One more run?
            </div>
            <div className="mt-1 text-sm text-arena-mist">
              Keep the roster, replay the season, or draft a brand-new five.
            </div>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              onClick={onResimulate}
              className="flex-1 rounded-full border border-white/12 bg-white/[0.025] px-5 py-2.5 font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-arena-mist transition hover:border-white/25 hover:text-white sm:flex-none"
            >
              Re-sim season
            </button>
            <button
              type="button"
              onClick={onNewRun}
              className="flex-1 rounded-full bg-arena-orange px-5 py-2.5 font-mono text-[8px] font-black uppercase tracking-[0.15em] text-arena-black transition hover:bg-[#ff814b] sm:flex-none"
            >
              Draft again
            </button>
          </div>
        </div>

        <footer className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 py-5 sm:flex-row sm:items-center">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-arena-mist/40">
            EuroLeague 38-0 · Fantasy season simulator
          </span>
          <button
            type="button"
            onClick={copyResult}
            className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-arena-orange transition hover:text-white"
          >
            {copied ? "Result copied to clipboard" : "Copy final result"}
          </button>
        </footer>
      </main>
    </div>
  );
}
