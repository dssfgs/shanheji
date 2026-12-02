import { createFileRoute, Link } from "@tanstack/react-router";
import { packages, places } from "@/lib/content";
import { buildPlan } from "@/lib/plan";
import { Money } from "@/components/bits";

export const Route = createFileRoute("/packages")({ component: PackagesPage });

function PackagesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cinnabar">套裝</p>
      <h1 className="mt-2 font-serif text-4xl">六條不把假期耗在路上的路線</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        價格是按「舒適、兩人一房」用本站估算器算出來的參考總額，不含國際段機票。你可以進規劃頁改天數。
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {packages.map((item) => {
          const quote = buildPlan({ cities: item.cities, days: item.days, travelers: 2, style: "舒適" });
          const names = item.cities.map((slug) => places.find((p) => p.slug === slug)?.name).join(" → ");
          return (
            <Link key={item.id} to="/packages/$id" params={{ id: item.id }} className="rounded-card border border-line bg-card p-5 hover:border-ink">
              <p className="text-xs tracking-widest text-cinnabar">
                {item.days} 日 · {item.season}
              </p>
              <h2 className="mt-2 font-serif text-3xl">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{names}</p>
              <p className="mt-3 text-sm text-ink-soft">{item.summary}</p>
              <p className="mt-4 text-sm">
                兩人參考 <Money amount={quote.budget.total} />
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
