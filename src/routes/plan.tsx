import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { btnGhost, btnPrimary, Money } from "@/components/bits";
import { places, type Style } from "@/lib/content";
import { buildPlan, packingList, tripTitle } from "@/lib/plan";
import { useTrips } from "@/lib/store";

export const Route = createFileRoute("/plan")({ component: PlanPage });

const STYLES: Style[] = ["省錢", "舒適", "寬裕"];

function PlanPage() {
  const cities = useTrips((s) => s.cities);
  const days = useTrips((s) => s.days);
  const travelers = useTrips((s) => s.travelers);
  const style = useTrips((s) => s.style);
  const from = useTrips((s) => s.from);
  const setDraft = useTrips((s) => s.setDraft);
  const toggleCity = useTrips((s) => s.toggleCity);
  const saveTrip = useTrips((s) => s.saveTrip);
  const hydrated = useTrips((s) => s.hydrated);
  const [saved, setSaved] = useState(false);

  const plan = useMemo(
    () => buildPlan({ cities, days, travelers, style }),
    [cities, days, travelers, style],
  );
  const pack = packingList(cities, new Date().getMonth() + 1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cinnabar">規劃</p>
      <h1 className="mt-2 font-serif text-4xl">排一版走得動的</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        點城市的順序就是路線順序。預算按房（兩人一間）和人頭分開算，最後一天若傍晚離開，住宿可以再減一晚。
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {places.map((place) => {
          const order = cities.indexOf(place.slug);
          const on = order >= 0;
          return (
            <button
              key={place.slug}
              type="button"
              onClick={() => {
                toggleCity(place.slug);
                setSaved(false);
              }}
              className={`h-11 rounded-full px-4 text-sm ${on ? "bg-cinnabar text-paper" : "border border-line bg-card text-ink"}`}
            >
              {on ? `${order + 1} ${place.name}` : place.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 rounded-card border border-line bg-card p-4 md:grid-cols-4">
        <label className="grid gap-1 text-sm">
          天數 {days}
          <input
            type="range"
            min={2}
            max={14}
            value={days}
            onChange={(event) => {
              setDraft({ days: Number(event.target.value) });
              setSaved(false);
            }}
            className="accent-cinnabar"
          />
        </label>
        <label className="grid gap-1 text-sm">
          人數
          <input
            type="number"
            min={1}
            max={8}
            value={travelers}
            onChange={(event) => setDraft({ travelers: Number(event.target.value) })}
            className="h-11 rounded-2xl border border-line bg-paper px-3"
          />
        </label>
        <label className="grid gap-1 text-sm">
          出發
          <select
            value={from}
            onChange={(event) => setDraft({ from: event.target.value })}
            className="h-11 rounded-2xl border border-line bg-paper px-3"
          >
            {["香港", "台灣", "海外", "中國境內"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="grid gap-1 text-sm">
          風格
          <div className="flex gap-1">
            {STYLES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDraft({ style: item })}
                className={`h-11 flex-1 rounded-full text-sm ${style === item ? "bg-ink text-paper" : "border border-line"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!hydrated ? (
        <p className="mt-8 text-sm text-muted">正在讀取你上次留下的城市…</p>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            {plan.warnings.map((warning) => (
              <p key={warning} className="mb-3 rounded-2xl bg-paper-deep px-4 py-3 text-sm">
                {warning}
              </p>
            ))}
            {plan.days.length === 0 ? (
              <p className="text-sm text-muted">先點上面的城市。</p>
            ) : (
              <ol className="grid gap-3">
                {plan.days.map((day) => (
                  <li key={day.day} className="rounded-card border border-line bg-card p-4">
                    <p className="text-xs text-cinnabar">
                      第 {day.day} 日 · 夜宿{day.sleep}
                    </p>
                    <h2 className="font-serif text-2xl">{day.title}</h2>
                    <ul className="mt-2 grid gap-1 text-sm text-ink-soft">
                      {day.blocks.map((block) => (
                        <li key={block}>{block}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <aside className="h-fit space-y-4 lg:sticky lg:top-24">
            <div className="rounded-card border border-line bg-card p-5">
              <p className="text-sm text-muted">
                {travelers} 人 · {style} · 從{from}出發
              </p>
              <p className="mt-2 font-serif text-3xl">
                <Money amount={plan.budget.total} />
              </p>
              <p className="text-xs text-muted">每人 <Money amount={plan.budget.perPerson} /></p>
              <ul className="mt-4 grid gap-2 text-sm">
                <BudgetRow label={`住宿 ${plan.budget.rooms} 間 × ${plan.budget.nights} 晚`} amount={plan.budget.lodging} />
                <BudgetRow label="餐飲" amount={plan.budget.food} />
                <BudgetRow label="門票" amount={plan.budget.tickets} />
                <BudgetRow label="市區交通" amount={plan.budget.local} />
                <BudgetRow label="城際" amount={plan.budget.intercity} />
              </ul>
              <button
                type="button"
                className={`${btnPrimary} mt-5 w-full`}
                disabled={!plan.days.length}
                onClick={() => {
                  try {
                    saveTrip({
                      id: crypto.randomUUID(),
                      title: tripTitle(cities, plan.days.length),
                      createdAt: new Date().toISOString(),
                      cities,
                      days: plan.days.length,
                      travelers,
                      style,
                      from,
                      plan,
                      note: "",
                    });
                    setSaved(true);
                  } catch (error) {
                    setSaved(false);
                    console.error(error);
                  }
                }}
              >
                {saved ? "已存進我的行程" : "存進我的行程"}
              </button>
              <Link to="/assistant" className={`${btnGhost} mt-2 w-full`}>
                請助手改一版
              </Link>
              <Link to="/trips" className="mt-3 block text-center text-sm text-muted">
                查看已存行程
              </Link>
            </div>
            <div className="rounded-card border border-line bg-card p-5">
              <h2 className="font-serif text-xl">行李</h2>
              <ul className="mt-3 grid gap-2 text-sm text-ink-soft">
                {pack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function BudgetRow({ label, amount }: { label: string; amount: number }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-line pb-2">
      <span className="text-muted">{label}</span>
      <Money amount={amount} />
    </li>
  );
}
