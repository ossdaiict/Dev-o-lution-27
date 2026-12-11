/** Tilted scrolling banner. Decorative: the same words appear elsewhere on the page. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div aria-hidden className="relative -mx-4 my-6 -rotate-2 border-y-3 border-black bg-[#fbbc05] py-3 text-black">
      <div className="marquee flex w-max text-2xl font-bold uppercase sm:text-3xl">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-8 pr-8">
                {item}
                <span className="size-3 rotate-45 bg-black" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
