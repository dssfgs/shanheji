import { createFileRoute, Link } from "@tanstack/react-router";
import { btnGhost, btnPrimary, Money } from "@/components/bits";
import { getPackage, getPlace } from "@/lib/content";
import { buildPlan } from "@/lib/plan";
import { useTrips } from "@/lib/store";

export const Route = createFileRoute("/packages_/$id")({ component: PackagePage });

function PackagePage() {
  const { id } = Route.useParams();
  const item = getPackage(id);
  const setDraft = useTrips((s) => s.setDraft);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-3xl">沒有這條路線</h1>
        <Link to="/packages" className={`${btnGhost} mt-6`}>
          回套裝
        </Link>
      </div>
    );
  }

  const quote = buildPlan({ cities: item.cities, days: item.days, travelers: 2, style: "舒適" });

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.3fr_0.7fr]">
      <div>
        <p className="text-sm text-cinnabar">
          {item.days} 日 · {item.pace}
        </p>
        <h1 className="mt-2 font-serif text-4xl">{item.title}</h1>
        <p className="mt-4 text-ink-soft">{item.summary}</p>
        <ol className="mt-8 grid gap-3">
          {item.outline.map((row) => (
            <li key={row.day} className="rounded-2xl border border-line bg-card px-4 py-3">
              <p className="text-xs text-cinnabar">{row.day}</p>
              <p className="mt-1 text-sm">{row.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <aside className="h-fit rounded-card border border-line bg-card p-5 lg:sticky lg:top-24">
        <p className="text-sm text-muted">城市</p>
        <p className="mt-1">{item.cities.map((slug) => getPlace(slug)?.name).join("、")}</p>
        <p className="mt-4 text-sm text-muted">適合季節</p>
        <p>{item.season}</p>
        <p className="mt-4 text-sm text-muted">兩人、舒適、含城際參考</p>
        <p className="font-serif text-3xl">
          <Money amount={quote.budget.total} />
        </p>
        <p className="mt-1 text-xs text-muted">每人約 <Money amount={quote.budget.perPerson} /></p>
        <button
          type="button"
          className={`${btnPrimary} mt-5 w-full`}
          onClick={() =>
            setDraft({
              cities: item.cities,
              days: item.days,
              travelers: 2,
              style: "舒適",
            })
          }
        >
          放進規劃再改
        </button>
        <Link to="/plan" className={`${btnGhost} mt-2 w-full`}>
          打開規劃
        </Link>
      </aside>
    </div>
  );
}
