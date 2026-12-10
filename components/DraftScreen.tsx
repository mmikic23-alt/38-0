"use client";

import ArenaBackdrop from "@/components/ArenaBackdrop";
import Brand from "@/components/Brand";
import PlayerCombobox from "@/components/PlayerCombobox";
import {
  CLUBS,
  CLUB_THEME,
  POSITION_JOBS,
  POSITION_LABELS,
  POSITIONS,
  getAssignablePositions,
  getPlayerPositions,
  type Club,
  type Era,
  type Player,
  type Position,
} from "@/data/players";

interface DraftScreenProps {
  roster: Partial<Record<Position, Player>>;
  roundIndex: number;
  openPositions: Position[];
  slot: { club: Club; era: Era } | null;
  spinning: boolean;
  reelClub: Club;
  reelEra: Era;
  lifelines: { team: number; era: number };
  blindMode: boolean;
  pendingPlayer: Player | null;
  pendingPosition: Position | null;
  eligible: Player[];
  draftError: string | null;
  slotWarning: string | null;
  onSelect: (player: Player) => void;
  onAssignPosition: (position: Position) => void;
  onConfirm: () => void;
  onToggleBlind: () => void;
  onRespin: (kind: "team" | "era") => void;
  onNewRun: () => void;
}

function PlayerAvatar({ player, large = false }: { player: Player; large?: boolean }) {
  const theme = CLUB_THEME[player.club];
  const initials = player.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-2xl font-display text-arena-black ${
        large ? "h-20 w-20 text-2xl" : "h-11 w-11 text-sm"
      }`}
      style={{
        background: `linear-gradient(145deg, ${theme.accent}, ${theme.secondary})`,
      }}
    >
      <div className="absolute inset-0 diagonal-stripes opacity-25" />
      <span className="relative drop-shadow-sm">{initials}</span>
    </div>
  );
}

function StatBlock({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.025] px-2 py-2.5 text-center">
      <div
        className={`font-mono text-base font-bold ${
          accent ? "text-arena-orange" : "text-white"
        }`}
      >
        {value}
      </div>
      <div className="mt-0.5 font-mono text-[7px] font-bold uppercase tracking-[0.16em] text-arena-mist/60">
        {label}
      </div>
    </div>
  );
}

export default function DraftScreen({
  roster,
  roundIndex,
  openPositions,
  slot,
  spinning,
  reelClub,
  reelEra,
  lifelines,
  blindMode,
  pendingPlayer,
  pendingPosition,
  eligible,
  draftError,
  slotWarning,
  onSelect,
  onAssignPosition,
  onConfirm,
  onToggleBlind,
  onRespin,
  onNewRun,
}: DraftScreenProps) {
  const displayClub = slot?.club ?? reelClub;
  const displayEra = slot?.era ?? reelEra;
  const displayTheme = CLUB_THEME[displayClub];
  const filled = POSITIONS.filter((slotPosition) => roster[slotPosition]).length;
  const roundNumber = roundIndex + 1;
  const pendingPositions = pendingPlayer
    ? getAssignablePositions(pendingPlayer, openPositions)
    : [];

  return (
    <div className="relative min-h-screen overflow-hidden bg-arena-black pb-16">
      <ArenaBackdrop intensity="soft" />

      <header className="relative z-20 border-b border-white/[0.07] bg-arena-black/55 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Brand compact />
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={blindMode}
              aria-label="Toggle Blind Mode"
              onClick={onToggleBlind}
              className={`flex items-center gap-2.5 rounded-full border px-3 py-2 transition ${
                blindMode
                  ? "border-arena-orange/40 bg-arena-orange/10 text-arena-orange"
                  : "border-white/10 bg-white/[0.025] text-arena-mist hover:border-white/20 hover:text-white"
              }`}
            >
              <span className="hidden font-mono text-[8px] font-bold uppercase tracking-[0.16em] sm:block">
                Blind mode
              </span>
              <span
                className={`relative h-4 w-8 rounded-full transition ${
                  blindMode ? "bg-arena-orange" : "bg-white/15"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${
                    blindMode ? "translate-x-[18px]" : "translate-x-0.5"
                  }`}
                />
              </span>
            </button>
            <button
              type="button"
              onClick={onNewRun}
              className="rounded-full border border-white/10 px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-mist transition hover:border-white/25 hover:text-white sm:px-4"
            >
              New run
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-arena-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-arena-orange shadow-[0_0_10px_rgba(255,107,44,0.7)]" />
              Draft room
            </div>
            <h1 className="mt-1.5 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
              Build the perfect five
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {POSITIONS.map((slotPosition) => {
              const isDone = Boolean(roster[slotPosition]);
              return (
                <div
                  key={slotPosition}
                  className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 font-mono text-[9px] font-bold transition ${
                    isDone
                      ? "border-arena-lime/30 bg-arena-lime/10 text-arena-lime"
                      : "border-arena-orange/25 bg-arena-orange/[0.06] text-arena-orange/80"
                  }`}
                >
                  {slotPosition}
                  {isDone && <span className="ml-1.5 text-[8px]">✓</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="order-2 space-y-4 xl:order-1">
            <div className="panel rounded-2xl p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                    Starting five
                  </div>
                  <div className="mt-1 font-display text-xl uppercase tracking-wide">
                    The lineup
                  </div>
                </div>
                <div className="font-mono text-[10px] font-bold text-arena-lime">
                  {filled} / 5
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {POSITIONS.map((slotPosition) => {
                  const player = roster[slotPosition];
                  const theme = player ? CLUB_THEME[player.club] : null;
                  const isAssignable = pendingPositions.includes(slotPosition);
                  const isChosen = pendingPosition === slotPosition;

                  return (
                    <div
                      key={slotPosition}
                      className={`rounded-xl border p-3 transition ${
                        player
                          ? "border-white/10 bg-white/[0.025]"
                          : isChosen
                            ? "border-arena-orange/65 bg-arena-orange/[0.12]"
                            : isAssignable
                              ? "border-arena-orange/35 bg-arena-orange/[0.05]"
                              : "border-dashed border-white/10 bg-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-[9px] font-black ${
                            player
                              ? "text-arena-black"
                              : isAssignable
                                ? "bg-arena-orange text-arena-black"
                                : "border border-arena-orange/20 bg-arena-orange/[0.06] text-arena-orange/80"
                          }`}
                          style={
                            player && theme
                              ? { backgroundColor: theme.accent }
                              : undefined
                          }
                        >
                          {slotPosition}
                        </div>
                        <div className="min-w-0 flex-1">
                          {player ? (
                            <>
                              <div className="truncate text-xs font-bold text-white">
                                {player.name}
                              </div>
                              <div className="mt-0.5 truncate font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/60">
                                {CLUB_THEME[player.club].short} · {player.era}
                              </div>
                            </>
                          ) : (
                            <>
                              <div
                                className={`text-xs font-bold ${
                                  isAssignable ? "text-arena-orange" : "text-arena-mist/60"
                                }`}
                              >
                                {isChosen
                                  ? "Selected slot"
                                  : isAssignable
                                    ? "Can play here"
                                    : "Open slot"}
                              </div>
                              <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/40">
                                {POSITION_JOBS[slotPosition]}
                              </div>
                            </>
                          )}
                        </div>
                        {player && !blindMode && (
                          <div className="shrink-0 text-right">
                            <div className="font-mono text-[9px] font-bold text-arena-orange">
                              {player.pir.toFixed(1)}
                            </div>
                            <div className="font-mono text-[6px] uppercase tracking-[0.1em] text-arena-mist/50">
                              PIR
                            </div>
                          </div>
                        )}
                        {player && blindMode && (
                          <div className="shrink-0 font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/40">
                            Hidden
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-arena-orange/25 bg-gradient-to-br from-arena-orange/[0.12] to-transparent p-4">
              <div className="absolute -right-6 -top-5 font-display text-7xl text-arena-orange/[0.08]">
                38-0
              </div>
              <div className="relative">
                <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-orange">
                  Season target
                </div>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-display text-4xl leading-none text-white">
                    38-0
                  </span>
                  <span className="mb-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/60">
                    perfection
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-arena-orange to-arena-lime transition-all duration-500"
                    style={{ width: `${(filled / 5) * 100}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-arena-mist/70">
                  Five legends. No weak links. Chemistry matters as much as star
                  power.
                </p>
              </div>
            </div>
          </aside>

          <div className="order-1 space-y-4 xl:order-2">
            <section className="panel relative overflow-hidden rounded-2xl">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arena-orange/70 to-transparent" />
              <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-arena-orange px-2 py-1 font-mono text-[8px] font-black uppercase tracking-[0.16em] text-arena-black">
                    Round {roundNumber} / 5
                  </span>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-arena-mist">
                    Any open position · Choose &amp; assign
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.16em]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      spinning
                        ? "animate-pulse bg-arena-orange"
                        : "bg-arena-lime"
                    }`}
                  />
                  <span className={spinning ? "text-arena-orange" : "text-arena-lime"}>
                    {spinning ? "Wheels in motion" : "Window locked"}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr]">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071017] p-4">
                    <div className="absolute inset-0 diagonal-stripes opacity-20" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-arena-mist/60">
                          Club wheel
                        </span>
                        <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/35">
                          {CLUBS.length} teams
                        </span>
                      </div>
                      <div
                        className={`mt-3 flex items-center gap-3 ${
                          spinning ? "reel-blur" : ""
                        }`}
                      >
                        <div
                          className="grid h-14 w-14 shrink-0 place-items-center rounded-xl font-display text-lg leading-none text-arena-black transition-colors duration-150"
                          style={{ backgroundColor: displayTheme.accent }}
                        >
                          {displayTheme.short}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-display text-2xl uppercase leading-none tracking-wide text-white sm:text-[1.75rem]">
                            {displayClub}
                          </div>
                          <div className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-arena-mist/60">
                            {displayTheme.city} · EuroLeague
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hidden items-center justify-center lg:flex">
                    <div className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] font-mono text-xs text-arena-mist/50">
                      ×
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071017] p-4">
                    <div className="absolute inset-0 diagonal-stripes opacity-20" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-arena-mist/60">
                          Era wheel
                        </span>
                        <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/35">
                          5 windows
                        </span>
                      </div>
                      <div className={`mt-3 ${spinning ? "reel-blur" : ""}`}>
                        <div className="font-display text-4xl uppercase leading-none tracking-wide text-white sm:text-[2.6rem]">
                          {displayEra}
                        </div>
                        <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em] text-arena-mist/60">
                          {spinning ? "Cycling the archive..." : "The golden window"}
                        </div>
                      </div>
                      <div className="mt-4 flex gap-1">
                        {[0, 1, 2, 3, 4].map((index) => (
                          <span
                            key={index}
                            className={`h-1 flex-1 rounded-full ${
                              displayEra ===
                              ["2000–2005", "2006–2010", "2011–2015", "2016–2020", "2021–2026"][
                                index
                              ]
                                ? "bg-arena-orange"
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-lg border border-arena-lime/20 bg-arena-lime/10 font-mono text-[9px] font-bold text-arena-lime">
                      {eligible.length}
                    </div>
                    <div>
                      <div className="font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-white">
                        Eligible players for your open slots
                      </div>
                      <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/50">
                        {spinning
                          ? "Calculating the board..."
                          : eligible.length > 0
                            ? `Open slots: ${openPositions.join(" · ")}`
                            : "No prospects available"}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onRespin("team")}
                      disabled={lifelines.team === 0 || spinning || !slot}
                      className="group flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2 text-left transition hover:border-arena-orange/35 hover:bg-arena-orange/[0.06] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/10 disabled:hover:bg-white/[0.025] sm:flex-none"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-arena-orange"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M20 11a8 8 0 1 0-2.35 5.65" strokeLinecap="round" />
                        <path d="M20 4v7h-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>
                        <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-white">
                          Team re-spin
                        </span>
                        <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/55">
                          {lifelines.team} left
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRespin("era")}
                      disabled={lifelines.era === 0 || spinning || !slot}
                      className="group flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2 text-left transition hover:border-arena-ice/35 hover:bg-arena-ice/[0.06] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/10 disabled:hover:bg-white/[0.025] sm:flex-none"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-arena-ice"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M4 13a8 8 0 1 0 2.35-5.65" strokeLinecap="round" />
                        <path d="M4 20v-7h7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>
                        <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-white">
                          Era re-spin
                        </span>
                        <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/55">
                          {lifelines.era} left
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                {slotWarning && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-arena-orange/30 bg-arena-orange/[0.07] px-3 py-2.5">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-arena-orange/20 font-mono text-[8px] font-black text-arena-orange">
                      !
                    </span>
                    <div>
                      <div className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-orange">
                        Free auto re-spin
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-arena-mist/75">
                        {slotWarning}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <section className="panel rounded-2xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/60">
                    Scouting board
                  </div>
                  <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-white">
                    Find your next player
                  </h2>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/60">
                    Open
                  </span>
                  <span className="font-mono text-[9px] font-bold text-arena-orange">
                    {openPositions.join(" · ")}
                  </span>
                </div>
              </div>

              {spinning || !slot ? (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-7 text-center">
                  <div className="mx-auto h-8 w-8 animate-pulse rounded-full border-2 border-arena-orange/30 border-t-arena-orange" />
                  <div className="mt-3 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-arena-mist">
                    Spinning the EuroLeague archive
                  </div>
                  <p className="mt-1.5 text-xs text-arena-mist/50">
                    Your next club and era are being selected.
                  </p>
                </div>
              ) : eligible.length === 0 ? (
                <div className="mt-4 rounded-xl border border-arena-orange/20 bg-arena-orange/[0.06] p-6 text-center">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-arena-orange">
                    No eligible players for your open slots
                  </div>
                  <p className="mt-2 text-xs text-arena-mist/70">
                    A free auto re-spin will find another club and era.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-4">
                    <PlayerCombobox
                      key={`${slot.club}-${slot.era}-${openPositions.join("-")}`}
                      players={eligible}
                      blindMode={blindMode}
                      selectedId={pendingPlayer?.id}
                      onSelect={onSelect}
                    />
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-[1.08fr_0.92fr]">
                    {pendingPlayer ? (
                      <div className="relative overflow-hidden rounded-xl border border-arena-orange/35 bg-gradient-to-br from-arena-orange/[0.12] to-transparent p-4">
                        <div className="absolute right-3 top-2 font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-arena-orange/70">
                          Scouted
                        </div>
                        <div className="flex items-center gap-3">
                          <PlayerAvatar player={pendingPlayer} large />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {getPlayerPositions(pendingPlayer).map((playerPosition) => (
                                <span
                                  key={playerPosition}
                                  className="rounded bg-arena-orange px-1.5 py-0.5 font-mono text-[8px] font-black text-arena-black"
                                >
                                  {playerPosition}
                                </span>
                              ))}
                              {getPlayerPositions(pendingPlayer).length > 1 && (
                                <span className="rounded border border-arena-orange/30 px-1.5 py-0.5 font-mono text-[7px] font-bold uppercase tracking-[0.1em] text-arena-orange">
                                  Dual
                                </span>
                              )}
                              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/55">
                                {pendingPlayer.country}
                              </span>
                            </div>
                            <div className="mt-1.5 truncate font-display text-2xl uppercase leading-none tracking-wide text-white">
                              {pendingPlayer.name}
                            </div>
                            <div className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/65">
                              {pendingPlayer.club} · {pendingPlayer.era}
                            </div>
                          </div>
                        </div>
                        <p className="mt-3 text-xs italic leading-relaxed text-arena-mist/75">
                          “{pendingPlayer.archetype}”
                        </p>
                        {blindMode ? (
                          <div className="mt-3 rounded-lg border border-dashed border-white/15 bg-black/20 px-3 py-2.5 text-center font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-mist/55">
                            Stats hidden · Blind Mode active
                          </div>
                        ) : (
                          <div className="stat-grid mt-3 gap-1.5">
                            <StatBlock label="PIR" value={pendingPlayer.pir.toFixed(1)} accent />
                            <StatBlock label="PPG" value={pendingPlayer.ppg.toFixed(1)} />
                            <StatBlock label="RPG" value={pendingPlayer.rpg.toFixed(1)} />
                            <StatBlock label="APG" value={pendingPlayer.apg.toFixed(1)} />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex min-h-[188px] flex-col items-center justify-center rounded-xl border border-dashed border-white/12 bg-white/[0.015] p-6 text-center">
                        <div className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] font-mono text-[9px] font-bold text-arena-mist/50">
                          ANY
                        </div>
                        <div className="mt-3 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-arena-mist/70">
                          Select a prospect
                        </div>
                        <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-arena-mist/45">
                          Open the search above and choose from{" "}
                          {eligible.length} eligible player
                          {eligible.length === 1 ? "" : "s"}.
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#071017] p-4">
                      <div>
                        <div className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-arena-mist/55">
                          Pick {roundNumber} of 5
                        </div>
                        <div className="mt-2 font-display text-2xl uppercase leading-none tracking-wide text-white">
                          {pendingPosition
                            ? `Lock the ${POSITION_LABELS[pendingPosition]}`
                            : "Choose a slot"}
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-arena-mist/60">
                          {pendingPosition
                            ? `${pendingPlayer?.name} will join the Dream Five at ${POSITION_LABELS[pendingPosition]}. No second chances once signed.`
                            : pendingPlayer
                              ? `${pendingPlayer.name} fits ${pendingPositions.map((playerPosition) => POSITION_LABELS[playerPosition]).join(" or ")}. Choose where to place them.`
                              : "Any eligible player can fill any open slot. Pick a player, then choose where they fit."}
                        </p>

                        {pendingPlayer && pendingPositions.length > 0 && (
                          <div className="mt-3">
                            <div className="font-mono text-[7px] font-bold uppercase tracking-[0.16em] text-arena-mist/45">
                              Assign to open slot
                            </div>
                            <div className={`mt-1.5 grid gap-1.5 ${pendingPositions.length > 1 ? "grid-cols-2" : ""}`}>
                              {pendingPositions.map((playerPosition) => {
                                const isChosen = pendingPosition === playerPosition;

                                return (
                                  <button
                                    key={playerPosition}
                                    type="button"
                                    onClick={() => onAssignPosition(playerPosition)}
                                    className={`rounded-lg border px-2.5 py-2 text-left transition ${
                                      isChosen
                                        ? "border-arena-orange bg-arena-orange text-arena-black"
                                        : "border-white/12 bg-white/[0.025] text-arena-mist hover:border-arena-orange/40 hover:bg-arena-orange/[0.07]"
                                    }`}
                                  >
                                    <span className="block font-mono text-[10px] font-black">
                                      {playerPosition}
                                    </span>
                                    <span
                                      className={`mt-0.5 block truncate font-mono text-[6px] font-bold uppercase tracking-[0.1em] ${
                                        isChosen ? "text-arena-black/70" : "text-arena-mist/45"
                                      }`}
                                    >
                                      {POSITION_LABELS[playerPosition]}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={onConfirm}
                        disabled={!pendingPlayer || !pendingPosition}
                        className="mt-4 flex w-full items-center justify-between rounded-xl bg-arena-orange px-4 py-3.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-arena-black transition hover:bg-[#ff814b] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-arena-mist/40"
                      >
                        <span>
                          {pendingPlayer && pendingPosition
                            ? `Sign ${pendingPlayer.name.split(" ")[0]} at ${pendingPosition}`
                            : pendingPlayer
                              ? "Choose a slot"
                              : "Awaiting pick"}
                        </span>
                        <span>→</span>
                      </button>
                      <div className="mt-2 text-center font-mono text-[7px] uppercase tracking-[0.14em] text-arena-mist/35">
                        {blindMode ? "Blind mode does not affect the simulation" : "Stats are era-adjusted PIR averages"}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      {draftError && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-pop-in rounded-xl border border-arena-orange/40 bg-[#1a0f0a]/95 px-4 py-3 text-center shadow-2xl backdrop-blur-xl">
          <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-arena-orange">
            {draftError}
          </div>
        </div>
      )}
    </div>
  );
}
