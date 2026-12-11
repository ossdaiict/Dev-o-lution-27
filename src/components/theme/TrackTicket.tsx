import type { LucideIcon } from "lucide-react";

export function TrackTicket({
  name,
  line,
  Icon,
  color,
}: {
  name: string;
  line: string;
  Icon: LucideIcon;
  color: string;
}) {
  return (
    <li className="odd:-rotate-1 even:rotate-1">
      <div className="ticket flex h-full min-h-80 flex-col text-black" style={{ background: color }}>
        <div className="flex h-[62%] min-h-52 flex-col justify-between gap-4 p-6">
          <Icon aria-hidden className="size-14" strokeWidth={1.5} />
          <h3 className="text-3xl font-bold uppercase leading-tight">{name}</h3>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 border-t-3 border-dashed border-black px-6 py-5">
          <p className="font-medium leading-snug">{line}</p>
          <div aria-hidden className="barcode h-7" />
        </div>
      </div>
    </li>
  );
}
