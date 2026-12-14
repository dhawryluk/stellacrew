import { SectionHeading } from "./ui";

export default function AtAGlance({ items }) {
  return (
    <section>
      <SectionHeading id="glance" title="At a Glance" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border-subtle bg-panel p-5"
          >
            <p className="text-xs tracking-widest text-text-main/60 uppercase">
              {item.label}
            </p>
            <p className="mt-2 text-lg font-extrabold text-accent">{item.value}</p>
            <p className="mt-1 text-sm text-text-main/70">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}