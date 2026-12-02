import { createFileRoute, Link } from "@tanstack/react-router";
import { corridors, cny, formatDuration, legBetween, places } from "@/lib/content";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/move")({ component: MovePage });

function MovePage() {
  const [from, setFrom] = useState("beijing");
  const [to, setTo] = useState("shanghai");
  const leg = useMemo(() => (from === to ? null : legBetween(from, to)), [from, to]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cinnabar">交通</p>
      <h1 className="mt-2 font-serif text-4xl">先高鐵，再考慮飛機和包車</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        數字是二等座或經濟艙的參考，用來排行程，不是票價保證。購票以 12306 和航空公司當日為準。
      </p>

      <section className="mt-8 rounded-card border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">兩座城怎麼接</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Select label="從" value={from} onChange={setFrom} />
          <Select label="到" value={to} onChange={setTo} />
        </div>
        {from === to ? (
          <p className="mt-4 text-sm text-muted">同一座城裡，地鐵和步行通常就夠。</p>
        ) : leg ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="方式" value={leg.mode} />
            <Stat label="時間" value={formatDuration(leg.minutes)} />
            <Stat label="參考票價" value={`${cny(leg.fare)}／人`} />
          </div>
        ) : null}
        <Link to="/plan" className="mt-4 inline-block text-sm text-cinnabar">
          把這幾座城放進完整預算
        </Link>
      </section>

      <section className="mt-8 grid gap-4">
        {corridors.map((item) => (
          <article key={item.name} className="rounded-card border border-line bg-card p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl">{item.name}</h2>
              <p className="text-sm text-cinnabar">{item.fare}</p>
            </div>
            <p className="mt-1 text-sm text-muted">
              {item.span} · {item.time}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              {item.stops.map((stop, index) => (
                <span key={stop} className="inline-flex items-center gap-2">
                  <span className="rounded-full bg-paper-deep px-3 py-1">{stop}</span>
                  {index < item.stops.length - 1 ? <span className="text-muted">—</span> : null}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-soft">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["飛機", "麗江、長距離跨區，飛機省下的是白天。兩端機場仍要各留兩小時，紅眼航班不要接第二天的爬山。"],
          ["包車", "陽朔、黃山景區接駁、慕田峪，半日包車大約數百元起，按車不按人。先講好等候和過路費。"],
          ["城裡", "地鐵優先。重慶看索道和輕軌，杭州西湖可以騎，國慶不要在景區租車。"],
        ].map(([title, text]) => (
          <article key={title} className="rounded-card bg-ink px-5 py-5 text-paper">
            <h2 className="font-serif text-2xl">{title}</h2>
            <p className="mt-2 text-sm text-paper/80">{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function Select({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 rounded-2xl border border-line bg-paper px-3 text-base"
      >
        {places.map((place) => (
          <option key={place.slug} value={place.slug}>
            {place.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-paper px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}
