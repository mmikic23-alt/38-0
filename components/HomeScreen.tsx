import Brand from "@/components/Brand";
import ArenaBackdrop from "@/components/ArenaBackdrop";
import { CLUBS, ERAS, PLAYERS } from "@/data/players";

interface HomeScreenProps {
  onStart: () => void;
}

const RULES = [
  {
    number: "01",
    title: "Spin the archive",
    copy: "Every round lands on a random club and era. Any eligible player can fill any open slot.",
    detail: `${CLUBS.length} clubs · ${ERAS.length} eras`,
  },
  {
    number: "02",
    title: "Build the five",
    copy: "Draft five players, then assign each to an open position. Dual-position stars can fill either slot.",
    detail: "5 rounds · flexible lineup",
  },
  {
    number: "03",
    title: "Burn a lifeline",
    copy: "You get one Team Re-spin and one Era Re-spin. Use them when the board does not fit your plan.",
    detail: "2 re-spins per run",
  },
  {
    number: "04",
    title: "Chase perfection",
    copy: "A 38-game regular season and the Final Four are simulated from PIR, role balance, and chemistry.",
    detail: "Target: 38-0",
  },
];

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-arena-black">
      <ArenaBackdrop />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Brand />
        <div className="flex items-center gap-3">
          <a
            href="#how-it-works"
            className="hidden rounded-full border border-white/10 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-arena-mist transition hover:border-white/25 hover:text-white sm:block"
          >
            How it works
          </a>
          <button
            type="button"
            onClick={onStart}
            className="rounded-full bg-arena-orange px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-arena-black transition hover:bg-[#ff814b] active:scale-[0.98]"
          >
            Draft now
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8">
        <section className="grid min-h-[640px] items-center gap-12 py-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16 lg:py-16">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-arena-orange/25 bg-arena-orange/10 px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-arena-orange shadow-[0_0_12px_rgba(255,107,44,0.9)]" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-arena-orange">
                The EuroLeague dream draft
              </span>
            </div>

            <h1 className="max-w-3xl font-display text-[4.3rem] uppercase leading-[0.82] tracking-[0.015em] text-white sm:text-[6rem] lg:text-[7.5rem]">
              38 games.
              <br />
              5 legends.
              <br />
              <span className="text-arena-orange text-glow">Zero losses.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-arena-mist sm:text-lg">
              Draft one icon from every era. Spin the club wheel, survive the
              board, then send your five through a 38-game EuroLeague marathon.
              The regular season must be flawless.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onStart}
                className="group relative overflow-hidden rounded-full bg-arena-orange px-8 py-4 font-mono text-xs font-black uppercase tracking-[0.2em] text-arena-black transition hover:bg-[#ff814b] active:scale-[0.99]"
              >
                <span className="relative z-10">Enter the draft room</span>
                <span className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/30 transition-transform duration-700 group-hover:translate-x-[480%]" />
              </button>
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-arena-mist">
                <span>
                  <strong className="text-white">{PLAYERS.length}</strong> players
                </span>
                <span className="h-3 w-px bg-white/15" />
                <span>
                  <strong className="text-white">{CLUBS.length}</strong> clubs
                </span>
                <span className="h-3 w-px bg-white/15" />
                <span>
                  <strong className="text-white">{ERAS.length}</strong> eras
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {["Blind Mode", "2 re-spins", "Final Four", "Shareable result"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-arena-mist"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-6 rounded-[3rem] bg-arena-orange/10 blur-3xl" />
            <div className="panel glow-orange relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
              <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-arena-orange/10 blur-3xl" />
              <div className="relative flex items-center justify-between border-b border-white/10 px-2 pb-4">
                <div>
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-arena-mist">
                    Franchise target
                  </div>
                  <div className="mt-1 font-display text-xl uppercase tracking-wide">
                    The perfect season
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-arena-lime/20 bg-arena-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-arena-lime">
                  <span className="h-1.5 w-1.5 rounded-full bg-arena-lime scoreboard-dot" />
                  Live goal
                </div>
              </div>

              <div className="relative px-2 pb-2 pt-5">
                <div className="font-display text-[8.3rem] leading-[0.8] tracking-[-0.025em] text-white sm:text-[10rem]">
                  38<span className="text-arena-orange">-</span>0
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-arena-mist">
                    Regular season record
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-arena-orange">
                    40 games total
                  </div>
                </div>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#071017] p-4">
                <div className="absolute inset-0 diagonal-stripes opacity-30" />
                <div className="relative">
                  <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-arena-mist/70">
                    <span>Dream Five starting grid</span>
                    <span>Season ready</span>
                  </div>
                  <div className="relative mt-5 h-36">
                    <div className="absolute inset-x-4 bottom-3 h-16 rounded-t-[50%] border border-white/10 border-b-0" />
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/[0.06]" />
                    <div className="absolute left-1/2 top-9 h-14 w-14 -translate-x-1/2 rounded-full border border-white/10" />
                    <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-arena-orange/70 bg-arena-orange/20" />

                    {[
                      { left: "16%", top: "56%", label: "PG" },
                      { left: "35%", top: "28%", label: "SG" },
                      { left: "63%", top: "28%", label: "SF" },
                      { left: "42%", top: "67%", label: "PF" },
                      { left: "70%", top: "61%", label: "C" },
                    ].map((spot) => (
                      <div
                        key={spot.label}
                        className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-arena-orange/40 bg-arena-orange/15 font-mono text-[8px] font-bold text-arena-orange shadow-[0_0_20px_rgba(255,107,44,0.14)]"
                        style={{ left: spot.left, top: spot.top }}
                      >
                        {spot.label}
                      </div>
                    ))}

                    <div className="absolute right-3 top-2 h-8 w-1 rounded-full bg-white/20" />
                    <div className="absolute right-1 top-3 h-6 w-6 rounded-full border-2 border-arena-orange/60" />
                  </div>
                  <div className="mt-1 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-arena-mist">
                      Build your five
                    </span>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-arena-lime">
                      0 / 5 signed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-10 py-12">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-arena-orange">
                The rules
              </div>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-wide sm:text-5xl">
                No room for error
              </h2>
            </div>
            <p className="hidden max-w-sm text-right text-sm leading-relaxed text-arena-mist md:block">
              A fantasy draft built for basketball sickos. Every pick matters,
              every role is real, and every loss ends the perfect dream.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {RULES.map((rule) => (
              <div
                key={rule.number}
                className="panel group relative overflow-hidden rounded-2xl p-5 transition hover:border-white/20"
              >
                <div className="absolute right-4 top-2 font-display text-6xl text-white/[0.035] transition group-hover:text-arena-orange/[0.08]">
                  {rule.number}
                </div>
                <div className="relative">
                  <div className="mb-8 flex h-8 w-8 items-center justify-center rounded-lg border border-arena-orange/25 bg-arena-orange/10 font-mono text-[9px] font-bold text-arena-orange">
                    {rule.number}
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-wide text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-2 min-h-[72px] text-sm leading-relaxed text-arena-mist">
                    {rule.copy}
                  </p>
                  <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-arena-mist/70">
                    {rule.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center">
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-arena-mist/60">
            EuroLeague 38-0 · A fantasy draft simulator
          </div>
          <button
            type="button"
            onClick={onStart}
            className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-arena-orange transition hover:text-white"
          >
            Start a new run →
          </button>
        </footer>
      </main>
    </div>
  );
}
