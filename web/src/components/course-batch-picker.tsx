/** Course and Batch selects shown at the top of admin content pages. */
export function CourseBatchPicker({
  courses = ["Trading Gemmology", "Geuda Heat Treatment", "CAD Jewellery Designing"],
  batches = ["Batch 38 · 64 students", "Batch 39"],
}: {
  courses?: string[];
  batches?: string[];
}) {
  const select = "h-11 rounded-xl border border-line bg-card px-3 text-sm";
  return (
    <div className="flex flex-wrap gap-2.5">
      <label className="flex">
        <span className="sr-only">Course</span>
        <select className={select}>
          {courses.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="flex">
        <span className="sr-only">Batch</span>
        <select className={select}>
          {batches.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
