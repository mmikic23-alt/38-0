interface BrandProps {
  compact?: boolean;
}

export default function Brand({ compact = false }: BrandProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative grid place-items-center rounded-2xl border border-white/15 bg-arena-orange text-arena-black shadow-[0_0_35px_rgba(255,107,44,0.28)] ${
          compact ? "h-10 w-10" : "h-12 w-12"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className={compact ? "h-6 w-6" : "h-7 w-7"}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="13.5" stroke="currentColor" strokeWidth="2.2" />
          <path d="M6.8 20h26.4" stroke="currentColor" strokeWidth="2.2" />
          <path d="M20 6.5c4.8 4.4 4.8 22.6 0 27" stroke="currentColor" strokeWidth="2.2" />
          <path d="M20 6.5c-4.8 4.4-4.8 22.6 0 27" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={`font-mono font-bold uppercase tracking-[0.28em] text-arena-mist ${
            compact ? "text-[8px]" : "text-[9px]"
          }`}
        >
          EuroLeague
        </div>
        <div
          className={`font-display tracking-[0.04em] text-white ${
            compact ? "text-2xl" : "text-[2rem]"
          }`}
        >
          38<span className="text-arena-orange">-</span>0
        </div>
      </div>
    </div>
  );
}
