import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnGhost, btnPrimary, Money } from "@/components/bits";
import { getPlace } from "@/lib/content";
import { useTrips } from "@/lib/store";

export const Route = createFileRoute("/trips")({ component: TripsPage });

function TripsPage() {
  const trips = useTrips((s) => s.trips);
  const removeTrip = useTrips((s) => s.removeTrip);
  const setDraft = useTrips((s) => s.setDraft);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-cinnabar">我的行程</p>
      <h1 className="mt-2 font-serif text-4xl">存在這部裝置</h1>
      <p className="mt-3 text-sm text-muted">換瀏覽器或清掉網站資料就會不見。沒有帳號，也不會上傳。</p>
      {!mounted ? (
        <p className="mt-8 text-sm text-muted">讀取中…</p>
      ) : trips.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-card px-5 py-8">
          <p>還沒有存過行程。</p>
          <Link to="/plan" className={`${btnPrimary} mt-4`}>
            去規劃
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {trips.map((trip) => (
            <li key={trip.id} className="rounded-card border border-line bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl">{trip.title}</h2>
                  <p className="text-sm text-muted">
                    {trip.cities.map((slug) => getPlace(slug)?.name).join(" → ")} · {trip.travelers} 人 · {trip.style} · {trip.from}
                  </p>
                </div>
                <p className="text-sm">
                  <Money amount={trip.plan.budget.total} />
                </p>
              </div>
              <div className="no-print mt-4 flex flex-wrap gap-2">
                <button type="button" className={btnGhost} onClick={() => setOpen(open === trip.id ? null : trip.id)}>
                  {open === trip.id ? "收起" : "展開每日"}
                </button>
                <button
                  type="button"
                  className={btnGhost}
                  onClick={() => {
                    setDraft({
                      cities: trip.cities,
                      days: trip.days,
                      travelers: trip.travelers,
                      style: trip.style,
                      from: trip.from,
                    });
                  }}
                >
                  載回規劃
                </button>
                <button type="button" className={btnGhost} onClick={() => window.print()}>
                  列印
                </button>
                <button type="button" className={btnGhost} onClick={() => removeTrip(trip.id)}>
                  刪除
                </button>
              </div>
              {open === trip.id ? (
                <ol className="mt-4 grid gap-2">
                  {trip.plan.days.map((day) => (
                    <li key={day.day} className="rounded-2xl bg-paper px-4 py-3 text-sm">
                      <p className="font-medium">
                        第 {day.day} 日 · {day.title}
                      </p>
                      <ul className="mt-1 text-ink-soft">
                        {day.blocks.map((block) => (
                          <li key={block}>{block}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
