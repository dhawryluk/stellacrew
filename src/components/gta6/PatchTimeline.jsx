import { Pill, SectionHeading } from "./ui";

export default function PatchTimeline({ patches, notesUrl }) {
  return (
    <section>
      <SectionHeading id="patches" title="Patch Notes">
        Every GTA VI title update, newest first.
      </SectionHeading>
      <ol className="relative space-y-4 border-l border-border-subtle pl-6">
        {patches.map((p, i) => (
          <li key={p.date} className="relative">
            <span
              className={`absolute top-1.5 -left-[1.95rem] h-3 w-3 rotate-45 ${
                i === 0 ? "bg-accent" : "bg-border-subtle"
              }`}
            />
            <div className="rounded-xl border border-border-subtle bg-panel p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-extrabold text-text-main">
                  {p.date}
                  {i === 0 && (
                    <span className="ml-2 align-middle">
                      <Pill tone="new">Latest</Pill>
                    </span>
                  )}
                </p>
                <p className="text-xs text-text-main/60">{p.version}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-text-main/80">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <a
        href={notesUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-sm font-bold text-accent hover:text-accent-hover"
      >
        Full notes on Rockstar Support ↗
      </a>
    </section>
  );
}