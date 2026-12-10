"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CLUB_THEME,
  getPlayerPositions,
  type Player,
} from "@/data/players";

interface PlayerComboboxProps {
  players: Player[];
  blindMode: boolean;
  selectedId?: string;
  onSelect: (player: Player) => void;
}

export default function PlayerCombobox({
  players,
  blindMode,
  selectedId,
  onSelect,
}: PlayerComboboxProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const filteredPlayers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return players;
    return players.filter((player) =>
      [player.name, player.country, player.archetype, player.club, player.era]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [players, query]);

  return (
    <div ref={containerRef} className="relative">
      <div
        className={`flex items-center gap-3 rounded-xl border bg-[#071017] px-4 py-3.5 transition ${
          open
            ? "border-arena-orange/50 shadow-[0_0_0_3px_rgba(255,107,44,0.07)]"
            : "border-white/10 hover:border-white/20"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 text-arena-orange"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4.5 4.5" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && filteredPlayers.length > 0) {
              onSelect(filteredPlayers[0]);
              setQuery("");
              setOpen(false);
            }
            if (event.key === "Escape") setOpen(false);
          }}
          placeholder="Search the scouting board..."
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-arena-mist/55"
          aria-label="Search eligible players"
          aria-expanded={open}
          role="combobox"
        />
        <div className="hidden items-center gap-2 sm:flex">
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-arena-mist">
            {filteredPlayers.length} available
          </span>
          <svg
            viewBox="0 0 12 12"
            className={`h-2.5 w-2.5 text-arena-mist transition ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="m2 4 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-2 max-h-[21rem] overflow-y-auto rounded-xl border border-white/15 bg-[#0a1219] p-1.5 shadow-[0_26px_70px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-arena-mist/70">
              Eligible prospects
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-arena-mist/50">
              {filteredPlayers.length} found
            </span>
          </div>

          {filteredPlayers.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-arena-mist">
                No players found
              </div>
              <p className="mt-2 text-xs text-arena-mist/60">
                Try a different name, country, or archetype.
              </p>
            </div>
          ) : (
            filteredPlayers.map((player) => {
              const theme = CLUB_THEME[player.club];
              const positions = getPlayerPositions(player);
              const selected = selectedId === player.id;
              return (
                <button
                  type="button"
                  key={player.id}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onSelect(player);
                    setQuery("");
                    setOpen(false);
                  }}
                  className={`option-row flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left ${
                    selected
                      ? "border-arena-orange/40 bg-arena-orange/10"
                      : "border-transparent hover:border-white/10 hover:bg-white/[0.045]"
                  }`}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[8px] font-black text-arena-black"
                    style={{ backgroundColor: theme.accent }}
                  >
                    {positions.join("/")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-white">
                        {player.name}
                      </span>
                      {selected && (
                        <span className="shrink-0 rounded bg-arena-orange/20 px-1.5 py-0.5 font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-arena-orange">
                          Selected
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-arena-mist/70">
                      {positions.join(" / ")} · {player.archetype} · {player.country}
                    </div>
                  </div>
                  {blindMode ? (
                    <div className="shrink-0 rounded border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-arena-mist/60">
                      Stats hidden
                    </div>
                  ) : (
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-[10px] font-bold text-arena-orange">
                        {player.pir.toFixed(1)} PIR
                      </div>
                      <div className="mt-0.5 font-mono text-[8px] text-arena-mist/65">
                        {player.ppg.toFixed(1)} PTS · {player.rpg.toFixed(1)} REB
                      </div>
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
