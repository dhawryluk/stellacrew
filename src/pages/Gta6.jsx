import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import gta6Logo from "../assets/gta6-logo.png";
import {
  AT_A_GLANCE,
  COMMUNITY,
  DISCORD_URL,
  FAQ,
  GUIDE_SECTIONS,
  LAST_UPDATED,
  MAPS,
  NAV,
  NEWS,
  OFFICIAL,
  PATCHES,
  PATCH_NOTES_URL,
  PRESS,
  REGIONS,
  SHORTS,
  TOOLS,
} from "../data/gta6";

/* ---------- small building blocks ---------- */

function SectionHeading({ id, title, accent = "cyan", children }) {
  const color = accent === "pink" ? "text-vice-pink" : "text-vice-cyan";
  return (
    <div className="mb-4">
      <h2
        id={id}
        className={`scroll-mt-24 text-sm font-bold tracking-widest uppercase ${color}`}
      >
        {title}
      </h2>
      {children && <p className="mt-1 text-sm text-text-main/70">{children}</p>}
    </div>
  );
}

function Pill({ children, tone = "default" }) {
  const tones = {
    default: "border-border-subtle text-text-main/60",
    spoiler: "border-vice-pink/60 text-vice-pink",
    new: "border-vice-cyan/60 text-vice-cyan font-bold",
  };
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function ExternalCard({ item }) {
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

function LinkRow({ href, title, meta, hover = "hover:border-vice-cyan" }) {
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

function matches(item, q) {
  if (!q) return true;
  const hay = `${item.title} ${item.desc} ${item.source ?? ""}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

/* ---------- page ---------- */

export default function Gta6() {
  const [query, setQuery] = useState("");
  const [hideSpoilers, setHideSpoilers] = useState(true);

  const visible = (item) =>
    matches(item, query) && !(hideSpoilers && item.spoiler);

  const filteredMaps = MAPS.filter(visible);
  const filteredSections = useMemo(
    () =>
      GUIDE_SECTIONS.map((s) => ({ ...s, items: s.items.filter(visible) })).filter(
        (s) => s.items.length > 0,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, hideSpoilers],
  );
  const hiddenSpoilerCount = GUIDE_SECTIONS.flatMap((s) => s.items).filter(
    (i) => i.spoiler && matches(i, query),
  ).length;
  const nothingFound =
    query && filteredMaps.length === 0 && filteredSections.length === 0;

  return (
    <div className="relative">
      <SEO
        title="GTA 6 Hub: Maps, Guides, Patch Notes and News"
        description="Everything for GTA VI in one place: interactive maps of Leonida, walkthroughs, collectibles, trophies, the latest patch notes and official Rockstar news."
        image="/images/share-image-v2.jpg"
        path="/gta6"
      />

      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-vice-pink/15 via-transparent to-vice-cyan/10" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:py-16">
        {/* HERO */}
        <section className="pt-6 text-center sm:pt-0">
          <img
            src={gta6Logo}
            alt="GTA VI"
            className="mx-auto h-32 w-auto object-contain drop-shadow-[0_0_30px_var(--color-vice-pink-glow)] sm:h-52"
          />
          <h1 className="mt-4 text-2xl font-extrabold tracking-wide text-accent sm:text-4xl">
            THE GTA VI HUB
          </h1>
          <p className="mt-2 text-sm tracking-widest text-text-main/80 sm:text-base">
            MAPS - GUIDES - PATCHES - NEWS
          </p>
          <p className="mt-3 text-xs text-text-main/50">
            Updated {LAST_UPDATED}
          </p>
        </section>

        {/* JUMP NAV */}
        <nav
          aria-label="Page sections"
          className="sticky top-0 z-20 -mx-4 mt-10 border-y border-border-subtle bg-panel/90 px-4 py-3 backdrop-blur"
        >
          <ul className="flex gap-2 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className="inline-block rounded-full border border-border-subtle px-3 py-1 text-xs font-bold tracking-wider text-text-main/80 uppercase transition hover:border-vice-cyan hover:text-accent-hover"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 space-y-16">
          {/* AT A GLANCE */}
          <section>
            <SectionHeading id="glance" title="At a Glance" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AT_A_GLANCE.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border-subtle bg-panel p-5"
                >
                  <p className="text-xs tracking-widest text-text-main/60 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-accent">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-text-main/70">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* OUR TOOLS */}
          <section>
            <SectionHeading id="tools" title="Stella Crew Tools" accent="pink">
              Built by us, free to use.
            </SectionHeading>
            <div className="grid gap-4 sm:grid-cols-2">
              {TOOLS.map((t) => (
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
                href={DISCORD_URL}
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

          {/* SEARCH + SPOILER TOGGLE (filters Maps and Guides) */}
          <div className="rounded-xl border border-border-subtle bg-panel p-4 sm:flex sm:items-center sm:gap-4">
            <label className="block flex-1">
              <span className="sr-only">Search maps and guides</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search maps and guides (try 'trophies', 'safes', 'cards')"
                className="w-full rounded-lg border border-border-subtle bg-transparent px-4 py-2 text-sm text-text-main placeholder:text-text-main/40 focus:border-vice-cyan focus:outline-none"
              />
            </label>
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-text-main/80 select-none sm:mt-0">
              <input
                type="checkbox"
                checked={hideSpoilers}
                onChange={(e) => setHideSpoilers(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              Hide spoilers
              {hideSpoilers && hiddenSpoilerCount > 0 && (
                <span className="text-xs text-text-main/50">
                  ({hiddenSpoilerCount} hidden)
                </span>
              )}
            </label>
          </div>

          {nothingFound && (
            <p className="text-center text-sm text-text-main/60">
              Nothing matches "{query}".{" "}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-bold text-accent underline"
              >
                Clear search
              </button>
            </p>
          )}

          {/* MAPS */}
          {filteredMaps.length > 0 && (
            <section>
              <SectionHeading id="maps" title="Interactive Maps">
                Each map is strongest at something different, so pick by what
                you're hunting for.
              </SectionHeading>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMaps.map((m) => (
                  <ExternalCard key={m.href} item={m} />
                ))}
              </div>

              {!query && (
                <>
                  <h3 className="mt-8 mb-3 text-xs font-bold tracking-widest text-vice-pink uppercase">
                    Jump to a region
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {REGIONS.map((r) => (
                      <a
                        key={r.slug}
                        href={`https://mygta.gg/map/${r.slug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-vice-cyan/40 bg-panel px-4 py-2 text-sm font-bold text-text-main transition hover:border-vice-cyan hover:text-accent-hover"
                      >
                        {r.name}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </section>
          )}

          {/* GUIDES */}
          {filteredSections.length > 0 && (
            <section>
              <SectionHeading id="guides" title="Guides" accent="pink">
                The best guides from independent community sites, sorted by
                what you're trying to do.
              </SectionHeading>

              {!query && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {filteredSections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="rounded-full bg-panel px-3 py-1 text-xs text-text-main/70 transition hover:text-accent-hover"
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              )}

              <div className="space-y-10">
                {filteredSections.map((s) => (
                  <div key={s.id}>
                    <h3
                      id={s.id}
                      className="scroll-mt-24 text-xs font-bold tracking-widest text-vice-cyan uppercase"
                    >
                      {s.title}
                    </h3>
                    <p className="mt-1 mb-3 text-sm text-text-main/60">
                      {s.blurb}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {s.items.map((item) => (
                        <ExternalCard key={item.href} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PATCH NOTES */}
          <section>
            <SectionHeading id="patches" title="Patch Notes">
              Every GTA VI title update, newest first.
            </SectionHeading>
            <ol className="relative space-y-4 border-l border-border-subtle pl-6">
              {PATCHES.map((p, i) => (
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
              href={PATCH_NOTES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-bold text-accent hover:text-accent-hover"
            >
              Full notes on Rockstar Support ↗
            </a>
          </section>

          {/* NEWS */}
          <section>
            <SectionHeading id="news" title="Official News" accent="pink" />
            <ul className="space-y-3">
              {NEWS.map((n) => (
                <LinkRow
                  key={n.href}
                  href={n.href}
                  title={n.title}
                  meta={`Rockstar Newswire · ${n.date}`}
                />
              ))}
            </ul>

            <h3 className="mt-8 mb-3 text-xs font-bold tracking-widest text-vice-cyan uppercase">
              Behind the scenes
            </h3>
            <ul className="space-y-3">
              {PRESS.map((p) => (
                <LinkRow
                  key={p.href}
                  href={p.href}
                  title={p.title}
                  meta={`${p.source} · ${p.date}`}
                  hover="hover:border-vice-pink"
                />
              ))}
            </ul>
          </section>

          {/* LATEST CLIPS (hidden until SHORTS has IDs) */}
          {SHORTS.length > 0 && (
            <section>
              <SectionHeading id="clips" title="Latest Clips" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SHORTS.map((id) => (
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
          )}

          {/* FAQ */}
          <section>
            <SectionHeading id="faq" title="FAQ" />
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border-subtle bg-panel p-4 open:border-accent/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-extrabold text-text-main marker:hidden focus-visible:outline-2 focus-visible:outline-accent">
                    {item.q}
                    <span
                      aria-hidden
                      className="text-accent transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-text-main/80">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* COMMUNITY + OFFICIAL */}
          <section>
            <SectionHeading id="community" title="Community" accent="pink" />
            <div className="grid gap-4 sm:grid-cols-2">
              {COMMUNITY.map((c) => (
                <ExternalCard key={c.href} item={c} />
              ))}
            </div>

            <h3 className="mt-8 mb-3 text-xs font-bold tracking-widest text-vice-cyan uppercase">
              Official sources
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {OFFICIAL.map((s) => (
                <ExternalCard key={s.href} item={s} />
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl border border-dashed border-accent/40 bg-locked p-8 text-center">
            <p className="text-lg font-extrabold tracking-wide text-accent">
              OPERATIVE TOOLS FOR VI: INCOMING
            </p>
            <p className="mt-2 text-text-main/70">
              Our own guides and tools are on the way. Join the Discord to see
              them first.
            </p>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-lg bg-accent px-5 py-2 font-extrabold text-black transition hover:bg-accent-hover"
            >
              Join the Discord
            </a>
          </section>

          {/* DISCLAIMER */}
          <p className="text-center text-xs leading-relaxed text-text-main/50">
            Unofficial fan page. Not affiliated with Rockstar Games or Take-Two
            Interactive. Grand Theft Auto VI and its artwork are © Rockstar
            Games. Linked maps and guides come from independent community sites
            (myGTA, GTABase, PowerPyx, Conquest Capped, GTA Boss and others) and
            the GTA Wiki on Fandom.
          </p>
        </div>
      </div>
    </div>
  );
}
