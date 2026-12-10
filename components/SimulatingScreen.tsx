"use client";

import { useEffect, useState } from "react";
import ArenaBackdrop from "@/components/ArenaBackdrop";
import Brand from "@/components/Brand";
import { CLUB_THEME, POSITIONS } from "@/data/players";
import { buildTeamProfile, type Roster } from "@/lib/simulate";

interface SimulatingScreenProps {
  roster: Roster;
}

export default function SimulatingScreen({ roster }: SimulatingScreenProps) {
  const [progress, setProgress] = useState(0);
  const profile = buildTeamProfile(roster);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 99) return 99;
        return Math.min(99, current + Math.max(1, Math.round((100 - current) * 0.07)));
      });
    }, 45);

    return () => window.clearInterval(interval);
  }, []);

  const filledGames = Math.floor((progress / 100) * 38);
  const status =
    progress < 26
      ? "Running the 38-game regular season"
      : progress < 58
        ? "Simulating rotation and chemistry"
        : progress < 84
          ? "Settling the Final Four bracket"
          : "Writing the history books";

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-arena-black">
      <ArenaBackdrop />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <Brand compact />
        <div className="flex items-center gap-2 rounded-full border border-arena-orange/25 bg-arena-orange/10 px-3.5 py-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-arena-orange" />
          <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-orange">
            Season simulation live
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 pb-16 sm:px-8">
        <div className="text-center">
          <div className="font-mono text-[9px] font-bold uppercase tracking-[0.28em] text-arena-orange">
            The Dream Five is locked
          </div>
          <h1 className="mt-3 font-display text-5xl uppercase leading-[0.9] tracking-wide text-white sm:text-7xl">
            Simulating
            <br />
            <span className="text-arena-orange text-glow">38 games</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-arena-mist sm:text-base">
            Every possession, every cold stretch, every clutch shot. Your five
            is about to find out what chemistry really means.
          </p>
        </div>

        <div className="panel glow-orange relative mt-8 overflow-hidden rounded-2xl p-5 sm:p-7">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arena-orange to-transparent" />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                {status}
              </div>
              <div className="mt-1 font-display text-4xl uppercase tracking-wide text-white">
                {progress}%
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist">
                Grade {profile.grade}
              </span>
              <span className="rounded-full border border-arena-lime/20 bg-arena-lime/[0.08] px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-lime">
                Chemistry {profile.chemistry}/20
              </span>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-arena-orange via-[#ff9b52] to-arena-lime transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(19,minmax(0,1fr))]">
            {Array.from({ length: 38 }).map((_, index) => (
              <div
                key={index}
                className={`h-2.5 rounded-sm transition-all duration-300 sm:h-3 ${
                  index < filledGames
                    ? index > 34
                      ? "bg-arena-lime shadow-[0_0_8px_rgba(200,255,77,0.35)]"
                      : "bg-arena-orange/80"
                    : "bg-white/[0.055]"
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex justify-between font-mono text-[7px] uppercase tracking-[0.16em] text-arena-mist/40">
            <span>Game 01</span>
            <span>Regular season</span>
            <span>Final Four</span>
          </div>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-5">
          {POSITIONS.map((position) => {
            const player = roster[position];
            const theme = CLUB_THEME[player.club];
            return (
              <div
                key={position}
                className="panel-soft flex items-center gap-3 rounded-xl px-3 py-3"
              >
                <div
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-[9px] font-black text-arena-black"
                  style={{ backgroundColor: theme.accent }}
                >
                  {position}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold text-white">
                    {player.name}
                  </div>
                  <div className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/55">
                    {theme.short} · {player.era}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-arena-mist/35">
          Calculating PIR impact · role balance · era chemistry
        </p>
      </main>
    </div>
  );
}
