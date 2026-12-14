import { ExternalCard, SectionHeading, SubHeading } from "./ui";

export default function CommunitySection({ community, official }) {
  return (
    <section>
      <SectionHeading id="community" title="Community" accent="pink" />
      <div className="grid gap-4 sm:grid-cols-2">
        {community.map((c) => (
          <ExternalCard key={c.href} item={c} />
        ))}
      </div>

      <div className="mt-8 mb-3">
        <SubHeading>Official sources</SubHeading>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {official.map((s) => (
          <ExternalCard key={s.href} item={s} />
        ))}
      </div>
    </section>
  );
}