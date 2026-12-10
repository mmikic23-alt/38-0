"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DraftScreen from "@/components/DraftScreen";
import HomeScreen from "@/components/HomeScreen";
import ResultScreen from "@/components/ResultScreen";
import SimulatingScreen from "@/components/SimulatingScreen";
import {
  CLUBS,
  CLUB_ERAS,
  ERAS,
  POSITIONS,
  getAssignablePositions,
  getEligiblePlayers,
  getValidCombos,
  type Club,
  type Era,
  type Player,
  type Position,
} from "@/data/players";
import { simulateSeason, type Roster, type SeasonResult } from "@/lib/simulate";

type Phase = "home" | "draft" | "simulating" | "result";

interface Slot {
  club: Club;
  era: Era;
}

const WHEEL_COMBOS: Slot[] = CLUBS.flatMap((club) =>
  CLUB_ERAS[club].map((era) => ({ club, era })),
);

type PartialRoster = Partial<Record<Position, Player>>;

function getDraftedIds(roster: PartialRoster): string[] {
  return POSITIONS.map((position) => roster[position])
    .filter((player): player is Player => Boolean(player))
    .map((player) => player.id);
}

function isCompleteRoster(roster: PartialRoster): roster is Roster {
  return POSITIONS.every((position) => Boolean(roster[position]));
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("home");
  const [roster, setRoster] = useState<PartialRoster>({});
  const [roundIndex, setRoundIndex] = useState(0);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [pendingPlayer, setPendingPlayer] = useState<Player | null>(null);
  const [pendingPosition, setPendingPosition] = useState<Position | null>(null);
  const [blindMode, setBlindMode] = useState(false);
  const [lifelines, setLifelines] = useState({ team: 1, era: 1 });
  const [reelClub, setReelClub] = useState<Club>(CLUBS[0]);
  const [reelEra, setReelEra] = useState<Era>(ERAS[0]);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [slotWarning, setSlotWarning] = useState<string | null>(null);
  const [result, setResult] = useState<SeasonResult | null>(null);

  const spinIntervalRef = useRef<number | null>(null);
  const spinTimeoutRef = useRef<number | null>(null);
  const simTimeoutRef = useRef<number | null>(null);
  const errorTimeoutRef = useRef<number | null>(null);

  const openPositions = useMemo(
    () => POSITIONS.filter((position) => !roster[position]),
    [roster],
  );

  const draftedIds = useMemo(() => getDraftedIds(roster), [roster]);

  const eligible = useMemo(() => {
    if (!slot) return [];
    return getEligiblePlayers(slot.club, slot.era, openPositions, draftedIds);
  }, [slot, openPositions, draftedIds]);

  const notify = useCallback((message: string) => {
    setDraftError(message);
    if (errorTimeoutRef.current) window.clearTimeout(errorTimeoutRef.current);
    errorTimeoutRef.current = window.setTimeout(() => {
      setDraftError(null);
    }, 3000);
  }, []);

  const clearSpinTimers = useCallback(() => {
    if (spinIntervalRef.current) {
      window.clearInterval(spinIntervalRef.current);
      spinIntervalRef.current = null;
    }
    if (spinTimeoutRef.current) {
      window.clearTimeout(spinTimeoutRef.current);
      spinTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearSpinTimers();
      if (simTimeoutRef.current) window.clearTimeout(simTimeoutRef.current);
      if (errorTimeoutRef.current) window.clearTimeout(errorTimeoutRef.current);
    };
  }, [clearSpinTimers]);

  const beginSpin = useCallback(
    (
      currentRoster: PartialRoster,
      options?: {
        mode?: "initial" | "team" | "era";
        currentSlot?: Slot | null;
        avoidSlot?: Slot | null;
      },
    ): boolean => {
      const currentOpenPositions = POSITIONS.filter(
        (position) => !currentRoster[position],
      );
      if (currentOpenPositions.length === 0) return false;

      const drafted = getDraftedIds(currentRoster);
      const validCombos = getValidCombos(currentOpenPositions, drafted);
      let combos = validCombos;

      if (options?.avoidSlot) {
        const differentCombos = combos.filter(
          (combo) =>
            combo.club !== options.avoidSlot?.club ||
            combo.era !== options.avoidSlot?.era,
        );
        if (differentCombos.length > 0) combos = differentCombos;
      }

      if (options?.mode === "team" && options.currentSlot) {
        const sameEra = combos.filter(
          (combo) =>
            combo.era === options.currentSlot?.era &&
            combo.club !== options.currentSlot?.club,
        );
        const differentClub = combos.filter(
          (combo) => combo.club !== options.currentSlot?.club,
        );
        combos =
          sameEra.length > 0
            ? sameEra
            : differentClub.length > 0
              ? differentClub
              : combos;
      }

      if (options?.mode === "era" && options.currentSlot) {
        const sameClub = combos.filter(
          (combo) =>
            combo.club === options.currentSlot?.club &&
            combo.era !== options.currentSlot?.era,
        );
        const differentEra = combos.filter(
          (combo) => combo.era !== options.currentSlot?.era,
        );
        combos =
          sameClub.length > 0
            ? sameClub
            : differentEra.length > 0
              ? differentEra
              : combos;
      }

      if (combos.length === 0) {
        return false;
      }

      const finalCombo = combos[Math.floor(Math.random() * combos.length)];

      clearSpinTimers();
      setPendingPlayer(null);
      setPendingPosition(null);
      setSlot(null);
      setSlotWarning(null);
      setDraftError(null);
      setSpinning(true);

      spinIntervalRef.current = window.setInterval(() => {
        const reelCombo =
          WHEEL_COMBOS[Math.floor(Math.random() * WHEEL_COMBOS.length)];
        setReelClub(reelCombo.club);
        setReelEra(reelCombo.era);
      }, 72);

      spinTimeoutRef.current = window.setTimeout(() => {
        if (spinIntervalRef.current) {
          window.clearInterval(spinIntervalRef.current);
          spinIntervalRef.current = null;
        }
        setReelClub(finalCombo.club);
        setReelEra(finalCombo.era);
        setSlot({ club: finalCombo.club, era: finalCombo.era });
        setSpinning(false);
      }, 1120);

      return true;
    },
    [clearSpinTimers],
  );

  useEffect(() => {
    if (!slot || spinning || openPositions.length === 0) return;
    if (eligible.length > 0) return;

    setSlotWarning(
      `No eligible players for your open slots (${openPositions.join(" · ")}) in ${slot.club} ${slot.era}. A free auto re-spin is coming in.`,
    );

    const timeout = window.setTimeout(() => {
      setSlotWarning(null);
      const started = beginSpin(roster, { avoidSlot: slot });
      if (!started) {
        setSlotWarning(
          "No valid draft window remains for the open slots. Start a new run.",
        );
        notify("The archive is empty for your remaining slots.");
      }
    }, 1100);

    return () => window.clearTimeout(timeout);
  }, [
    beginSpin,
    eligible.length,
    notify,
    openPositions,
    roster,
    slot,
    spinning,
  ]);

  const startNewRun = useCallback(() => {
    clearSpinTimers();
    if (simTimeoutRef.current) {
      window.clearTimeout(simTimeoutRef.current);
      simTimeoutRef.current = null;
    }
    if (errorTimeoutRef.current) {
      window.clearTimeout(errorTimeoutRef.current);
      errorTimeoutRef.current = null;
    }

    setRoster({});
    setRoundIndex(0);
    setSlot(null);
    setPendingPlayer(null);
    setPendingPosition(null);
    setBlindMode(false);
    setLifelines({ team: 1, era: 1 });
    setDraftError(null);
    setSlotWarning(null);
    setResult(null);
    setPhase("draft");
    window.scrollTo({ top: 0, behavior: "smooth" });

    const started = beginSpin({});
    if (!started) {
      notify("The archive could not open a draft window. Try again.");
    }
  }, [beginSpin, clearSpinTimers, notify]);

  const handleSelect = useCallback(
    (player: Player) => {
      const assignablePositions = getAssignablePositions(player, openPositions);
      setPendingPlayer(player);
      setPendingPosition(
        assignablePositions.length === 1 ? assignablePositions[0] : null,
      );
    },
    [openPositions],
  );

  const handleAssignPosition = useCallback(
    (nextPosition: Position) => {
      if (!pendingPlayer || !openPositions.includes(nextPosition)) return;
      if (
        !getAssignablePositions(pendingPlayer, openPositions).includes(
          nextPosition,
        )
      ) {
        return;
      }
      setPendingPosition(nextPosition);
    },
    [openPositions, pendingPlayer],
  );

  const handleConfirm = useCallback(() => {
    if (!pendingPlayer || !slot || !pendingPosition) return;

    if (
      !openPositions.includes(pendingPosition) ||
      !getAssignablePositions(pendingPlayer, openPositions).includes(
        pendingPosition,
      )
    ) {
      notify("That position is no longer available for this player.");
      return;
    }

    const newRoster: PartialRoster = {
      ...roster,
      [pendingPosition]: pendingPlayer,
    };

    setRoster(newRoster);
    setPendingPlayer(null);
    setPendingPosition(null);
    setSlot(null);
    setSlotWarning(null);

    const nextIndex = roundIndex + 1;

    if (nextIndex >= POSITIONS.length) {
      if (!isCompleteRoster(newRoster)) {
        notify("The lineup is incomplete. Start a new run.");
        return;
      }

      setPhase("simulating");
      setResult(null);
      window.scrollTo({ top: 0, behavior: "smooth" });

      if (simTimeoutRef.current) {
        window.clearTimeout(simTimeoutRef.current);
      }

      simTimeoutRef.current = window.setTimeout(() => {
        const seasonResult = simulateSeason(newRoster);
        setResult(seasonResult);
        setPhase("result");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 3050);
      return;
    }

    setRoundIndex(nextIndex);
    const started = beginSpin(newRoster);
    if (!started) {
      notify("No eligible prospects found for the next round. Start a new run.");
    }
  }, [
    beginSpin,
    notify,
    openPositions,
    pendingPlayer,
    pendingPosition,
    roster,
    roundIndex,
    slot,
  ]);

  const handleRespin = useCallback(
    (kind: "team" | "era") => {
      if (spinning || !slot) return;
      if (lifelines[kind] <= 0) {
        notify(`Your ${kind === "team" ? "Team" : "Era"} Re-spin is already spent.`);
        return;
      }

      const started = beginSpin(roster, {
        mode: kind,
        currentSlot: slot,
      });

      if (!started) {
        notify("There is no alternative window for your open slots.");
        return;
      }

      setLifelines((current) => ({
        ...current,
        [kind]: current[kind] - 1,
      }));
    },
    [beginSpin, lifelines, notify, roster, slot, spinning],
  );

  const handleResimulate = useCallback(() => {
    if (!isCompleteRoster(roster)) return;

    setPhase("simulating");
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (simTimeoutRef.current) {
      window.clearTimeout(simTimeoutRef.current);
    }

    simTimeoutRef.current = window.setTimeout(() => {
      const seasonResult = simulateSeason(roster);
      setResult(seasonResult);
      setPhase("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 3050);
  }, [roster]);

  if (phase === "home") {
    return <HomeScreen onStart={startNewRun} />;
  }

  if (phase === "draft") {
    return (
      <DraftScreen
        roster={roster}
        roundIndex={roundIndex}
        openPositions={openPositions}
        slot={slot}
        spinning={spinning}
        reelClub={reelClub}
        reelEra={reelEra}
        lifelines={lifelines}
        blindMode={blindMode}
        pendingPlayer={pendingPlayer}
        pendingPosition={pendingPosition}
        eligible={eligible}
        draftError={draftError}
        slotWarning={slotWarning}
        onSelect={handleSelect}
        onAssignPosition={handleAssignPosition}
        onConfirm={handleConfirm}
        onToggleBlind={() => setBlindMode((current) => !current)}
        onRespin={handleRespin}
        onNewRun={startNewRun}
      />
    );
  }

  if (phase === "simulating" && isCompleteRoster(roster)) {
    return <SimulatingScreen roster={roster} />;
  }

  if (phase === "result" && isCompleteRoster(roster) && result) {
    return (
      <ResultScreen
        roster={roster}
        result={result}
        onNewRun={startNewRun}
        onResimulate={handleResimulate}
      />
    );
  }

  return <HomeScreen onStart={startNewRun} />;
}
