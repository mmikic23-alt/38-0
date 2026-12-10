"use client";

import ArenaBackdrop from "@/components/ArenaBackdrop";
import Brand from "@/components/Brand";
import {
  CLUB_THEME,
  ERAS,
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
  eligible: Player[];
  draftError: string | null;
  slotWarning: string | null;
  onDraft: (player: Player, position: Position) => void;
  onToggleBlind: () => void;
  onRespin: (kind: "team" | "era") => void;
  onNewRun: () => void;
}

function PlayerCard({
  player,
  openPositions,
  blindMode,
  onDraft,
}: {
  player: Player;
  openPositions: Position[];
  blindMode: boolean;
  onDraft: (player: Player, position: Position) => void;
}) {
  const positions = getPlayerPositions(player);
  const assignable = getAssignablePositions(player, openPositions);
  const singlePick = assignable.length === 1;
  const stats: Array<{ label: string; value: string; accent?: boolean }> = [
    { label: "PIR", value: player.pir.toFixed(1), accent: true },
    { label: "PPG", value: player.ppg.toFixed(1) },
    { label: "RPG", value: player.rpg.toFixed(1) },
    { label: "APG", value: player.apg.toFixed(1) },
  ];

  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold text-white">{player.name}</div>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            {positions.map((position) => {
              const isOpen = assignable.includes(position);

              if (!singlePick && isOpen) {
                return (
                  <button
                    key={position}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDraft(player, position);
                    }}
                    className="rounded bg-arena-orange px-1.5 py-0.5 font-mono text-[8px] font-black text-arena-black transition hover:bg-[#ff814b]"
                    aria-label={`Draft ${player.name} at ${POSITION_LABELS[position]}`}
                  >
                    {position}
                  </button>
                );
              }

              return (
                <span
                  key={position}
                  className={`rounded px-1.5 py-0.5 font-mono text-[8px] font-bold ${
                    isOpen
                      ? "bg-arena-orange/15 text-arena-orange"
                      : "border border-white/10 text-arena-mist/50"
                  }`}
                >
                  {position}
                </span>
              );
            })}
            <span className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/50">
              {player.country}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-md border px-1.5 py-1 font-mono text-[7px] font-bold uppercase tracking-[0.12em] ${
            singlePick
              ? "border-arena-lime/20 bg-arena-lime/10 text-arena-lime"
              : "border-arena-orange/25 bg-arena-orange/10 text-arena-orange"
          }`}
        >
          {singlePick ? "Draft" : "Pick slot"}
        </span>
      </div>

      <div className="mt-1.5 flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/45">
          {player.archetype}
        </span>
        <span className="shrink-0 font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/45">
          {singlePick ? "Tap to sign" : "Tap a position"}
        </span>
      </div>

      {blindMode ? (
        <div className="mt-2 rounded-md border border-dashed border-white/10 bg-black/20 px-2 py-1.5 text-center font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-arena-mist/50">
          Stats hidden
        </div>
      ) : (
        <div className="mt-2 grid grid-cols-4 gap-1">
          {stats.map(({ label, value, accent }) => (
            <div
              key={label}
              className="rounded-md border border-white/[0.06] bg-white/[0.025] px-1 py-1 text-center"
            >
              <div
                className={`font-mono text-[10px] font-bold ${
                  accent ? "text-arena-orange" : "text-white"
                }`}
              >
                {value}
              </div>
              <div className="font-mono text-[6px] font-bold uppercase tracking-[0.12em] text-arena-mist/50">
                {label}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );

  if (singlePick) {
    return (
      <button
        type="button"
        onClick={() => onDraft(player, assignable[0])}
        className="w-full rounded-xl border border-white/10 bg-[#071017] p-2.5 text-left transition hover:border-arena-orange/40 hover:bg-arena-orange/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-arena-orange/60 sm:p-3"
        aria-label={`Draft ${player.name} at ${POSITION_LABELS[assignable[0]]}`}
      >
        {body}
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#071017] p-2.5 transition hover:border-arena-orange/25 hover:bg-arena-orange/[0.035] sm:p-3">
      {body}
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
  eligible,
  draftError,
  slotWarning,
  onDraft,
  onToggleBlind,
  onRespin,
  onNewRun,
}: DraftScreenProps) {
  const displayClub = slot?.club ?? reelClub;
  const displayEra = slot?.era ?? reelEra;
  const displayTheme = CLUB_THEME[displayClub];
  const eraIndex = ERAS.indexOf(displayEra);
  const filled = POSITIONS.filter((slotPosition) => roster[slotPosition]).length;
  const roundNumber = roundIndex + 1;

  return (
    <div className="relative min-h-screen overflow-hidden bg-arena-black pb-12">
      <ArenaBackdrop intensity="soft" />

      <header className="relative z-20 border-b border-white/[0.07] bg-arena-black/55 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-3 py-3 sm:px-6 lg:px-8">
          <Brand compact />
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={blindMode}
              aria-label="Toggle Blind Mode"
              onClick={onToggleBlind}
              className={`flex items-center gap-2 rounded-full border px-2.5 py-1.5 transition ${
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
              className="rounded-full border border-white/10 px-2.5 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-mist transition hover:border-white/25 hover:text-white sm:px-3"
            >
              New run
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-3 pt-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-arena-orange shadow-[0_0_10px_rgba(255,107,44,0.7)]" />
              Draft room
            </div>
            <h1 className="mt-1 font-display text-2xl uppercase tracking-wide text-white sm:text-3xl">
              Build the perfect five
            </h1>
          </div>
          <div className="flex items-center gap-1.5">
            {POSITIONS.map((slotPosition) => {
              const isDone = Boolean(roster[slotPosition]);
              return (
                <div
                  key={slotPosition}
                  className={`flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 font-mono text-[8px] font-bold transition ${
                    isDone
                      ? "border-arena-lime/30 bg-arena-lime/10 text-arena-lime"
                      : "border-arena-orange/25 bg-arena-orange/[0.06] text-arena-orange/80"
                  }`}
                >
                  {slotPosition}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="order-2 xl:order-1">
            <div className="panel rounded-2xl p-3 sm:p-4 xl:sticky xl:top-20">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <div className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-arena-mist/60">
                    Starting five
                  </div>
                  <div className="mt-0.5 font-display text-lg uppercase tracking-wide">
                    The lineup
                  </div>
                </div>
                <div className="font-mono text-[10px] font-bold text-arena-lime">
                  {filled} / 5
                </div>
              </div>

              <div className="mt-2.5 space-y-1.5">
                {POSITIONS.map((slotPosition) => {
                  const player = roster[slotPosition];
                  const theme = player ? CLUB_THEME[player.club] : null;

                  return (
                    <div
                      key={slotPosition}
                      className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${
                        player
                          ? "border-white/10 bg-white/[0.025]"
                          : "border-dashed border-white/10 bg-transparent"
                      }`}
                    >
                      <div
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-md font-mono text-[8px] font-black ${
                          player
                            ? "text-arena-black"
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
                            <div className="truncate text-xs font-semibold text-white">
                              {player.name}
                            </div>
                            <div className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/55">
                              {theme?.short} / {player.era}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="text-xs font-semibold text-arena-mist/65">
                              Open slot
                            </div>
                            <div className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/40">
                              {POSITION_LABELS[slotPosition]}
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
                        <div className="shrink-0 font-mono text-[6px] uppercase tracking-[0.1em] text-arena-mist/40">
                          Hidden
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-arena-orange/20 bg-arena-orange/[0.06] p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl leading-none text-white">
                    38-0
                  </span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/60">
                    perfection
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-arena-orange to-arena-lime transition-all duration-500"
                    style={{ width: `${(filled / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </aside>

          <div className="order-1 space-y-3 xl:order-2">
            <section className="panel relative overflow-hidden rounded-2xl">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arena-orange/70 to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5 sm:px-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-arena-orange px-2 py-1 font-mono text-[8px] font-black uppercase tracking-[0.14em] text-arena-black">
                    Round {roundNumber} / 5
                  </span>
                  <span className="hidden font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-mist sm:inline">
                    Any open position
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[7px] font-bold uppercase tracking-[0.14em]">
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

              <div className="p-3 sm:p-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071017] p-2.5 sm:p-3.5">
                    <div className="absolute inset-0 diagonal-stripes opacity-15" />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-arena-mist/60">
                          Club
                        </span>
                        <span className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/35">
                          {displayTheme.city}
                        </span>
                      </div>
                      <div
                        className={`mt-2 flex items-center gap-2 ${
                          spinning ? "reel-blur" : ""
                        }`}
                      >
                        <div
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display text-xs leading-none text-arena-black transition-colors duration-150 sm:h-10 sm:w-10 sm:text-sm"
                          style={{ backgroundColor: displayTheme.accent }}
                        >
                          {displayTheme.short}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div
                            className="line-clamp-2 min-h-[2.1rem] font-display text-base uppercase leading-[1.05] tracking-wide text-white sm:min-h-[2.4rem] sm:text-lg"
                            title={displayClub}
                          >
                            {displayClub}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/50">
                            EuroLeague club
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071017] p-2.5 sm:p-3.5">
                    <div className="absolute inset-0 diagonal-stripes opacity-15" />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-arena-mist/60">
                          Era
                        </span>
                        <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/35">
                          5 windows
                        </span>
                      </div>
                      <div className={`mt-2 ${spinning ? "reel-blur" : ""}`}>
                        <div className="truncate font-display text-lg uppercase leading-none tracking-wide text-white sm:text-2xl">
                          {displayEra}
                        </div>
                        <div className="mt-1 truncate font-mono text-[7px] uppercase tracking-[0.12em] text-arena-mist/50">
                          {spinning ? "Cycling archive" : "Golden window"}
                        </div>
                      </div>
                      <div className="mt-2 flex gap-1">
                        {[0, 1, 2, 3, 4].map((index) => (
                          <span
                            key={index}
                            className={`h-1 flex-1 rounded-full ${
                              index === eraIndex
                                ? "bg-arena-orange"
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-md border border-arena-lime/20 bg-arena-lime/10 font-mono text-[8px] font-bold text-arena-lime">
                      {eligible.length}
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-white">
                        Eligible now
                      </div>
                      <div className="truncate font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/50">
                        {spinning
                          ? "Calculating..."
                          : eligible.length > 0
                            ? `Open: ${openPositions.join(" / ")}`
                            : "No prospects available"}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => onRespin("team")}
                      disabled={lifelines.team === 0 || spinning || !slot}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.025] px-2.5 py-1.5 transition hover:border-arena-orange/35 hover:bg-arena-orange/[0.06] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/10 disabled:hover:bg-white/[0.025]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3 text-arena-orange"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M20 11a8 8 0 1 0-2.35 5.65" strokeLinecap="round" />
                        <path d="M20 4v7h-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-white">
                        Team ({lifelines.team})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRespin("era")}
                      disabled={lifelines.era === 0 || spinning || !slot}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.025] px-2.5 py-1.5 transition hover:border-arena-ice/35 hover:bg-arena-ice/[0.06] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/10 disabled:hover:bg-white/[0.025]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3 text-arena-ice"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M4 13a8 8 0 1 0 2.35-5.65" strokeLinecap="round" />
                        <path d="M4 20v-7h7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-white">
                        Era ({lifelines.era})
                      </span>
                    </button>
                  </div>
                </div>

                {slotWarning && (
                  <div className="mt-2 flex items-start gap-2 rounded-xl border border-arena-orange/30 bg-arena-orange/[0.07] px-2.5 py-2">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-arena-orange/20 font-mono text-[8px] font-black text-arena-orange">
                      !
                    </span>
                    <div>
                      <div className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-arena-orange">
                        Free auto re-spin
                      </div>
                      <p className="mt-0.5 text-[10px] leading-relaxed text-arena-mist/75">
                        {slotWarning}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <section className="panel rounded-2xl p-3 sm:p-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-arena-mist/60">
                    Instant picks
                  </div>
                  <h2 className="mt-0.5 font-display text-xl uppercase tracking-wide text-white sm:text-2xl">
                    Tap a player to draft
                  </h2>
                </div>
                <div className="flex items-center gap-1">
                  {openPositions.map((position) => (
                    <span
                      key={position}
                      className="rounded border border-arena-orange/25 bg-arena-orange/[0.06] px-1.5 py-0.5 font-mono text-[8px] font-bold text-arena-orange"
                    >
                      {position}
                    </span>
                  ))}
                </div>
              </div>

              {spinning || !slot ? (
                <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-8 text-center">
                  <div className="mx-auto h-7 w-7 animate-pulse rounded-full border-2 border-arena-orange/30 border-t-arena-orange" />
                  <div className="mt-2.5 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-arena-mist">
                    Spinning the EuroLeague archive
                  </div>
                  <p className="mt-1 text-xs text-arena-mist/50">
                    Your next club and era are being selected.
                  </p>
                </div>
              ) : eligible.length === 0 ? (
                <div className="mt-3 rounded-xl border border-arena-orange/20 bg-arena-orange/[0.06] px-3 py-6 text-center">
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-arena-orange">
                    No eligible players for your open slots
                  </div>
                  <p className="mt-1.5 text-xs text-arena-mist/70">
                    A free auto re-spin will find another club and era.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2 2xl:grid-cols-3">
                    {eligible.map((player) => (
                      <PlayerCard
                        key={player.id}
                        player={player}
                        openPositions={openPositions}
                        blindMode={blindMode}
                        onDraft={onDraft}
                      />
                    ))}
                  </div>
                  <div className="mt-2 text-center font-mono text-[7px] uppercase tracking-[0.1em] text-arena-mist/35">
                    One-tap picks sign immediately. Dual-position cards show open slot buttons.
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      {draftError && (
        <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-pop-in rounded-xl border border-arena-orange/40 bg-[#1a0f0a]/95 px-4 py-2.5 text-center shadow-2xl backdrop-blur-xl">
          <div className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-orange">
            {draftError}
          </div>
        </div>
      )}
    </div>
  );
}
