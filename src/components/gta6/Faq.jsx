import { SectionHeading } from "./ui";

export default function Faq({ items }) {
  return (
    <section>
      <SectionHeading id="faq" title="FAQ" />
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-border-subtle bg-panel p-4 open:border-accent/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-extrabold text-text-main marker:hidden focus-visible:outline-2 focus-visible:outline-accent">
              {item.q}
              <span aria-hidden className="text-accent transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-text-main/80">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}