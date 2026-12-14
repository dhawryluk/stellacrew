import { LinkRow, SectionHeading, SubHeading } from "./ui";

export default function NewsList({ news, press }) {
  return (
    <section>
      <SectionHeading id="news" title="Official News" accent="pink" />
      <ul className="space-y-3">
        {news.map((n) => (
          <LinkRow
            key={n.href}
            href={n.href}
            title={n.title}
            meta={`Rockstar Newswire · ${n.date}`}
          />
        ))}
      </ul>

      <div className="mt-8 mb-3">
        <SubHeading>Behind the scenes</SubHeading>
      </div>
      <ul className="space-y-3">
        {press.map((p) => (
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
  );
}