import { SectionHeading } from "./ui";

// Renders nothing until you add YouTube Shorts IDs to SHORTS in data/gta6.js.
export default function Clips({ ids }) {
  if (ids.length === 0) return null;

  return (
    <section>
      <SectionHeading id="clips" title="Latest Clips" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map((id) => (
          <div
            key={id}
            className="aspect-[9/16] overflow-hidden rounded-xl border border-border-subtle bg-panel"
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${id}`}
              title="StellaCrew GTA 6 short"
              loading="lazy"
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </section>
  );
}