// Shared building blocks for the GTA VI pages.

export function SectionHeading({ id, title, accent = "cyan", children }) {
  const color = accent === "pink" ? "text-vice-pink" : "text-vice-cyan";
  return (
    <div className="mb-4">
      <h2
        id={id}
        className={`scroll-mt-36 text-sm font-bold tracking-widest uppercase ${color}`}
      >
        {title}
      </h2>
      {children && <p className="mt-1 text-sm text-text-main/70">{children}</p>}
    </div>
  );
}

export function SubHeading({ id, accent = "cyan", children }) {
  const color = accent === "pink" ? "text-vice-pink" : "text-vice-cyan";
  return (
    <h3
      id={id}
      className={`scroll-mt-36 text-xs font-bold tracking-widest uppercase ${color}`}
    >
      {children}
    </h3>
  );
}

const PILL_TONES = {
  default: "border-border-subtle text-text-main/60",
  spoiler: "border-vice-pink/60 text-vice-pink",
  new: "border-vice-cyan/60 text-vice-cyan font-bold",
};

export function Pill({ children, tone = "default" }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${PILL_TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export function ExternalCard({ item }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-xl border border-border-subtle bg-panel p-5 transition hover:-translate-y-1 hover:border-vice-cyan hover:shadow-[0_0_25px_var(--color-vice-pink-glow)]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-extrabold text-text-main group-hover:text-accent-hover">
          {item.title} <span aria-hidden>↗</span>
        </p>
        {item.spoiler ? (
          <Pill tone="spoiler">Spoilers</Pill>
        ) : (
          item.source && <Pill>{item.source}</Pill>
        )}
      </div>
      <p className="mt-1 text-sm text-text-main/70">{item.desc}</p>
      {item.spoiler && item.source && (
        <p className="mt-2 text-xs text-text-main/50">{item.source}</p>
      )}
    </a>
  );
}

export function LinkRow({ href, title, meta, hover = "hover:border-vice-cyan" }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex flex-col gap-1 rounded-xl border border-border-subtle bg-panel p-4 transition sm:flex-row sm:items-center sm:justify-between ${hover}`}
      >
        <span className="font-bold text-text-main group-hover:text-accent-hover">
          {title} <span aria-hidden>↗</span>
        </span>
        <span className="text-xs text-text-main/60 sm:shrink-0">{meta}</span>
      </a>
    </li>
  );
}

export function DiscordButton({ href, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-lg bg-accent px-5 py-2 font-extrabold text-black transition hover:bg-accent-hover ${className}`}
    >
      Join the Discord
    </a>
  );
}
