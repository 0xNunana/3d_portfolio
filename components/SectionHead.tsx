/**
 * Shared section opener: index number and label on a hairline, then an editorial headline.
 * `title` lines are rendered one per row; wrap a phrase in *asterisks* for the serif accent.
 */
export default function SectionHead({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: string[];
  aside?: React.ReactNode;
}) {
  return (
    <div className="mb-14 sm:mb-20">
      <div className="flex items-center gap-4 border-t border-line pt-4" data-reveal>
        <span className="label text-accent">{index}</span>
        <span className="label">{label}</span>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.5rem,6.5vw,5.75rem)] lg:col-span-9" data-reveal>
          {title.map((line) => (
            <span key={line} className="block">
              {renderAccent(line)}
            </span>
          ))}
        </h2>
        {aside && (
          <div className="self-end text-muted lg:col-span-3 lg:pb-2" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}

export function renderAccent(line: string) {
  return line.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith("*") ? (
      <span key={i} className="serif-accent">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}
