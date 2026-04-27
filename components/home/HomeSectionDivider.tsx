/**
 * Full-width decorative strip: purple side accents, dark green bands, white centre.
 */
export function HomeSectionDivider() {
  return (
    <div className="flex w-full items-stretch" aria-hidden>
      <div className="w-1 shrink-0 bg-[#7b79d3] sm:w-1.5" />
      <div className="flex min-h-[64px] flex-1 flex-col sm:min-h-[76px]">
        <div className="h-3 shrink-0 bg-[#1d2421] sm:h-3.5" />
        <div className="min-h-9 flex-1 bg-white sm:min-h-11" />
        <div className="h-3 shrink-0 bg-[#1d2421] sm:h-3.5" />
      </div>
      <div className="w-1 shrink-0 bg-[#7b79d3] sm:w-1.5" />
    </div>
  );
}
