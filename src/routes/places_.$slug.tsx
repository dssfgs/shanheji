import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnPrimary, btnGhost } from "@/components/bits";
import { cny, getPlace, seasonNote, stays } from "@/lib/content";
import { useTrips } from "@/lib/store";

export const Route = createFileRoute("/places_/$slug")({ component: PlacePage });

function PlacePage() {
  const { slug } = Route.useParams();
  const place = getPlace(slug);
  const toggleCity = useTrips((s) => s.toggleCity);
  const selected = useTrips((s) => s.cities.includes(slug));
  const notes = useTrips((s) => s.notes);
  const cityNotes = notes.filter((n) => n.slug === slug);
  const addNote = useTrips((s) => s.addNote);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!place) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-3xl">找不到這座城</h1>
        <Link to="/places" search={{ q: "", region: "全部", theme: "全部" }} className={`${btnGhost} mt-6`}>
          回目的地
        </Link>
      </div>
    );
  }

  const cityStays = stays.filter((stay) => stay.city === place.slug);

  return (
    <article>
      <div className="relative h-[46vh] min-h-72">
        <img src={place.image} alt={place.tagline} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-6xl px-4 pb-8 text-paper">
          <p className="text-sm">
            {place.region} · {place.province}
          </p>
          <h1 className="mt-1 font-serif text-5xl">{place.name}</h1>
          <p className="mt-2 max-w-xl text-paper/90">{place.tagline}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-base text-ink-soft">{place.summary}</p>
          <p className="mt-3 text-sm text-cinnabar">{seasonNote(place)}</p>
          <p className="mt-1 text-sm text-muted">避開：{place.avoid}</p>
          <h2 className="mt-8 font-serif text-2xl">值得留時間的地方</h2>
          <ul className="mt-4 grid gap-3">
            {place.highlights.map((item) => (
              <li key={item.name} className="rounded-2xl border border-line bg-card px-4 py-3">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-serif text-2xl">可以這樣排</h2>
          <ol className="mt-4 grid gap-3">
            {place.rhythm.map((day, index) => (
              <li key={day.title} className="rounded-2xl border border-line bg-card px-4 py-3">
                <p className="text-xs text-cinnabar">第 {index + 1} 天 · {day.title}</p>
                <ul className="mt-2 grid gap-1 text-sm text-ink-soft">
                  {day.blocks.map((block) => (
                    <li key={block}>{block}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <h2 className="mt-8 font-serif text-2xl">寫在這部裝置上的筆記</h2>
          <p className="mt-1 text-xs text-muted">只存在你的瀏覽器，不會公開。</p>
          <form
            className="mt-3 grid gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!text.trim()) return;
              addNote({
                id: crypto.randomUUID(),
                slug: place.slug,
                author: author.trim() || "旅人",
                text: text.trim(),
                at: new Date().toISOString(),
              });
              setText("");
            }}
          >
            <input
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="怎麼稱呼你（可留空）"
              className="h-11 rounded-2xl border border-line bg-card px-4"
            />
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="例如：慕田峪比八達嶺好走。"
              className="min-h-24 rounded-2xl border border-line bg-card px-4 py-3"
            />
            <button type="submit" className={btnGhost}>
              留下筆記
            </button>
          </form>
          <ul className="mt-4 grid gap-2">
            {mounted &&
              cityNotes.map((note) => (
                <li key={note.id} className="rounded-2xl bg-paper-deep px-4 py-3 text-sm">
                  <p className="text-xs text-muted">{note.author}</p>
                  <p className="mt-1">{note.text}</p>
                </li>
              ))}
          </ul>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-line bg-card p-5">
            <p className="text-sm text-muted">建議天數</p>
            <p className="font-serif text-3xl">{place.daysSuggested} 日</p>
            <p className="mt-4 text-sm text-muted">舒適雙人房參考</p>
            <p className="font-serif text-2xl">{cny(place.lodge.舒適)} <span className="text-sm text-muted">／晚</span></p>
            <p className="mt-4 text-sm text-muted">吃</p>
            <p className="text-sm">{place.food.join("、")}</p>
            <p className="mt-4 text-sm text-muted">進出</p>
            <p className="text-sm">{place.rail}</p>
            {place.altitude ? <p className="mt-4 text-sm text-cinnabar">{place.altitude}</p> : null}
            <button
              type="button"
              className={`${btnPrimary} mt-5 w-full`}
              onClick={() => toggleCity(place.slug)}
            >
              {mounted && selected ? "已放入規劃，再按可移除" : "放入規劃"}
            </button>
            <Link to="/plan" className={`${btnGhost} mt-2 w-full`}>
              去排天數
            </Link>
          </div>
          <div className="rounded-card border border-line bg-card p-5">
            <h2 className="font-serif text-xl">住宿參考</h2>
            <ul className="mt-3 grid gap-3">
              {cityStays.map((stay) => (
                <li key={stay.id}>
                  <p className="font-medium">{stay.name}</p>
                  <p className="text-xs text-muted">
                    {stay.area} · {stay.kind} · {cny(stay.price)}／晚
                  </p>
                  <p className="text-sm text-ink-soft">{stay.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">示範目錄，不是空房。請自行向酒店確認。</p>
          </div>
        </aside>
      </div>
    </article>
  );
}
