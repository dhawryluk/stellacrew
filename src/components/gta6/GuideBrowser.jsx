// Search box + spoiler toggle, plus the Maps and Guides sections they filter.

import { useState } from "react";
import { ExternalCard, SectionHeading, SubHeading } from "./ui";

function matches(item, q) {
  if (!q) return true;
  const hay = `${item.title} ${item.desc} ${item.source ?? ""}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function SearchBar({ query, setQuery, hideSpoilers, setHideSpoilers, hiddenCount }) {
  return (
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
        {hideSpoilers && hiddenCount > 0 && (
          <span className="text-xs text-text-main/50">({hiddenCount} hidden)</span>
        )}
      </label>
    </div>
  );
}

function MapsSection({ maps, regions, showRegions }) {
  return (
    <section>
      <SectionHeading id="maps" title="Interactive Maps">
        Each map is strongest at something different, so pick by what you're
        hunting for.
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {maps.map((m) => (
          <ExternalCard key={m.href} item={m} />
        ))}
      </div>

      {showRegions && (
        <>
          <div className="mt-8 mb-3">
            <SubHeading accent="pink">Jump to a region</SubHeading>
          </div>
          <div className="flex flex-wrap gap-2">
            {regions.map((r) => (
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
  );
}

function GuidesSection({ sections, showChips }) {
  return (
    <section>
      <SectionHeading id="guides" title="Guides" accent="pink">
        The best guides from independent community sites, sorted by what
        you're trying to do.
      </SectionHeading>

      {showChips && (
        <div className="mb-6 flex flex-wrap gap-2">
          {sections.map((s) => (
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
        {sections.map((s) => (
          <div key={s.id}>
            <SubHeading id={s.id}>{s.title}</SubHeading>
            <p className="mt-1 mb-3 text-sm text-text-main/60">{s.blurb}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.items.map((item) => (
                <ExternalCard key={item.href} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function GuideBrowser({ maps, regions, guideSections }) {
  const [query, setQuery] = useState("");
  const [hideSpoilers, setHideSpoilers] = useState(true);

  const visible = (item) => matches(item, query) && !(hideSpoilers && item.spoiler);

  const filteredMaps = maps.filter(visible);
  const filteredSections = guideSections
    .map((s) => ({ ...s, items: s.items.filter(visible) }))
    .filter((s) => s.items.length > 0);

  const hiddenCount = guideSections
    .flatMap((s) => s.items)
    .filter((i) => i.spoiler && matches(i, query)).length;

  const nothingFound =
    query && filteredMaps.length === 0 && filteredSections.length === 0;

  return (
    <>
      <SearchBar
        query={query}
        setQuery={setQuery}
        hideSpoilers={hideSpoilers}
        setHideSpoilers={setHideSpoilers}
        hiddenCount={hiddenCount}
      />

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

      {filteredMaps.length > 0 && (
        <MapsSection maps={filteredMaps} regions={regions} showRegions={!query} />
      )}

      {filteredSections.length > 0 && (
        <GuidesSection sections={filteredSections} showChips={!query} />
      )}
    </>
  );
}