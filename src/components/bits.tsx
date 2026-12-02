import { Link } from "@tanstack/react-router";
import { cny, hkd, type Place } from "@/lib/content";

export const btnPrimary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cinnabar px-5 text-sm font-medium text-paper hover:bg-cinnabar-deep disabled:opacity-50";
export const btnGhost =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-card px-5 text-sm font-medium text-ink hover:bg-paper-deep";
export const btnInk =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper";

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link
      to="/places/$slug"
      params={{ slug: place.slug }}
      className="group overflow-hidden rounded-card border border-line bg-card"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={place.image}
          alt={`${place.name}：${place.tagline}`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-paper px-3 py-1 text-xs text-ink">
          {place.region}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl">{place.name}</h3>
          <span className="text-xs text-muted">{place.daysSuggested} 日左右</span>
        </div>
        <p className="text-sm text-ink-soft">{place.tagline}</p>
        <p className="text-xs text-muted">舒適住宿參考 {cny(place.lodge.舒適)}／晚 · 約 {hkd(place.lodge.舒適)}</p>
      </div>
    </Link>
  );
}

export function Money({ amount }: { amount: number }) {
  return (
    <span>
      {cny(amount)}
      <span className="ml-1 text-muted">約 {hkd(amount)}</span>
    </span>
  );
}

export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-4 text-sm leading-7 text-ink-soft">
      {blocks.map((block, index) => {
        const lines = block.split("\n").filter(Boolean);
        const isList = lines.every((line) => /^[-・]/.test(line.trim()) || /^\d+[.)．]/.test(line.trim()));
        if (isList) {
          return (
            <ul key={index} className="grid gap-2">
              {lines.map((line) => (
                <li key={line} className="border-l-2 border-cinnabar pl-3">
                  {line.replace(/^[-・]\s*/, "").replace(/^\d+[.)．]\s*/, "")}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div key={index} className="space-y-2">
            {lines.map((line) => {
              if (/^#{1,3}\s/.test(line)) {
                return (
                  <h3 key={line} className="font-serif text-xl text-ink">
                    {line.replace(/^#{1,3}\s*/, "")}
                  </h3>
                );
              }
              return <p key={line}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

function renderInline(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-medium text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
