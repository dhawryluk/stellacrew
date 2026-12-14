import { Link } from "react-router-dom";
import { Pill, SectionHeading } from "./ui";

export default function ToolsSection({ tools, discordUrl }) {
  return (
    <section>
      <SectionHeading id="tools" title="Stella Crew Tools" accent="pink">
        Built by us, free to use.
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="group block rounded-xl border border-accent/40 bg-panel p-5 transition hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_25px_var(--color-vice-pink-glow)]"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-extrabold text-text-main group-hover:text-accent-hover">
                {t.title} →
              </p>
              {t.badge && <Pill tone="new">{t.badge}</Pill>}
            </div>
            <p className="mt-1 text-sm text-text-main/70">{t.desc}</p>
          </Link>
        ))}
        <a
          href={discordUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-center rounded-xl border border-dashed border-accent/40 bg-locked p-5 transition hover:border-accent"
        >
          <p className="font-extrabold text-accent">More tools incoming</p>
          <p className="mt-1 text-sm text-text-main/70">
            Join the Discord to try new tools first. →
          </p>
        </a>
      </div>
    </section>
  );
}