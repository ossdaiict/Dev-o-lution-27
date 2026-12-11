/** Letters drop in one by one and jump when the pointer touches them. */
export function BouncyText({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => {
          const before = words.slice(0, w).join("").length;
          return (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((letter, l) => (
                  <span key={l} className="letter" style={{ animationDelay: `${(before + l) * 40}ms` }}>
                    {letter}
                  </span>
                ))}
              </span>{" "}
            </span>
          );
        })}
      </span>
    </>
  );
}
