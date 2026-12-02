import { createFileRoute } from "@tanstack/react-router";
import { PlaceCard } from "@/components/bits";
import { places, REGIONS, THEMES } from "@/lib/content";

export const Route = createFileRoute("/places")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
    region: typeof search.region === "string" ? search.region : "全部",
    theme: typeof search.theme === "string" ? search.theme : "全部",
  }),
  component: PlacesPage,
});

function PlacesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q.trim();
  const filtered = places.filter((place) => {
    const regionOk = search.region === "全部" || place.region === search.region;
    const themeOk = search.theme === "全部" || place.themes.includes(search.theme);
    const blob = `${place.name}${place.province}${place.tagline}${place.summary}${place.food.join("")}${place.themes.join("")}`;
    const queryOk = !q || blob.includes(q);
    return regionOk && themeOk && queryOk;
  });

  function setSearch(patch: Partial<typeof search>) {
    navigate({ search: { ...search, ...patch } });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-cinnabar">目的地</p>
      <h1 className="mt-2 font-serif text-4xl">十二座走得動的城</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        不是中國的全部，是第一次或第二次去、又想自己排的人比較不容易排錯的一批。
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Filter label="全部地區" active={search.region === "全部"} onClick={() => setSearch({ region: "全部" })} />
        {REGIONS.map((region) => (
          <Filter key={region} label={region} active={search.region === region} onClick={() => setSearch({ region })} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Filter label="全部主題" active={search.theme === "全部"} onClick={() => setSearch({ theme: "全部" })} />
        {THEMES.map((theme) => (
          <Filter key={theme} label={theme} active={search.theme === theme} onClick={() => setSearch({ theme })} />
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">{filtered.length} 座</p>
      {filtered.length === 0 ? (
        <p className="mt-6 rounded-card border border-line bg-card px-5 py-8 text-sm text-muted">
          沒有符合的城市。清掉篩選，或換一個詞，例如「米粉」「城牆」。
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      )}
    </div>
  );
}

function Filter({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 rounded-full px-4 text-sm ${active ? "bg-ink text-paper" : "border border-line bg-card text-ink"}`}
    >
      {label}
    </button>
  );
}
