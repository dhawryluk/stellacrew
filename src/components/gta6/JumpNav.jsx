export default function JumpNav({ items }) {
  return (
    <nav
      aria-label="Page sections"
      className="sticky top-[72px] z-20 -mx-4 mt-10 border-y border-border-subtle bg-panel/90 px-4 py-3 backdrop-blur"
    >
      <ul className="flex gap-2 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
        {items.map((n) => (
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
  );
}
