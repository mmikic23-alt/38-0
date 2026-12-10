interface ArenaBackdropProps {
  intensity?: "soft" | "full";
}

export default function ArenaBackdrop({ intensity = "full" }: ArenaBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`arena-grid absolute inset-0 ${intensity === "soft" ? "opacity-30" : "opacity-50"}`} />
      <div className="absolute left-1/2 top-[-28rem] h-[54rem] w-[54rem] -translate-x-1/2 rounded-full bg-arena-orange/[0.07] blur-3xl" />
      <div className="absolute bottom-[-18rem] right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-arena-ice/[0.035] blur-3xl" />
      <div className="court-sheen absolute inset-x-0 bottom-0 h-[46rem] opacity-70" />
      <div className="absolute inset-x-0 bottom-0 h-[36rem]">
        <div className="court-arc opacity-50" />
        <div className="court-arc-inner opacity-60" />
        <div className="court-key opacity-40" />
      </div>
      <div className="absolute inset-0 arena-vignette" />
    </div>
  );
}
