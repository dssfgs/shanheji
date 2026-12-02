import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { getPlace, stays, cny } from "@/lib/content";

export const Route = createFileRoute("/stays")({ component: StaysPage });

function StaysPage() {
  const [city, setCity] = useState("全部");
  const [kind, setKind] = useState("全部");
  const cities = [...new Set(stays.map((stay) => stay.city))];
  const kinds = [...new Set(stays.map((stay) => stay.kind))];
  const filtered = stays.filter((stay) => (city === "全部" || stay.city === city) && (kind === "全部" || stay.kind === kind));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cinnabar">住宿</p>
      <h1 className="mt-2 font-serif text-4xl">住在對的那一側</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        這些是按地段整理的參考，不是即時空房，也沒有下單。價錢是雙人房平日的量級，旺季會跳。
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Chip active={city === "全部"} onClick={() => setCity("全部")}>
          全部城市
        </Chip>
        {cities.map((slug) => (
          <Chip key={slug} active={city === slug} onClick={() => setCity(slug)}>
            {getPlace(slug)?.name}
          </Chip>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip active={kind === "全部"} onClick={() => setKind("全部")}>
          全部類型
        </Chip>
        {kinds.map((item) => (
          <Chip key={item} active={kind === item} onClick={() => setKind(item)}>
            {item}
          </Chip>
        ))}
      </div>
      <div className="mt-6 grid gap-3">
        {filtered.map((stay) => {
          const place = getPlace(stay.city);
          return (
            <article key={stay.id} className="grid gap-3 rounded-card border border-line bg-card p-4 sm:grid-cols-[160px_1fr_auto] sm:items-center">
              {place ? (
                <img src={place.image} alt="" className="h-28 w-full rounded-2xl object-cover sm:h-24" />
              ) : null}
              <div>
                <p className="text-xs text-cinnabar">
                  {place?.name} · {stay.area} · {stay.kind}
                </p>
                <h2 className="font-serif text-2xl">{stay.name}</h2>
                <p className="text-sm text-muted">{stay.note}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-serif text-2xl">{cny(stay.price)}</p>
                <p className="text-xs text-muted">／晚 · 參考</p>
                {place ? (
                  <Link to="/places/$slug" params={{ slug: place.slug }} className="mt-2 inline-block text-sm text-cinnabar">
                    看這座城
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 rounded-full px-4 text-sm ${active ? "bg-ink text-paper" : "border border-line bg-card"}`}
    >
      {children}
    </button>
  );
}
