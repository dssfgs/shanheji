import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, BookOpen, Compass, TrainFront, Wallet } from "lucide-react";
import { btnPrimary, PlaceCard } from "@/components/bits";
import { guides, packages, places } from "@/lib/content";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const featured = ["beijing", "guilin", "chengdu", "hangzhou"].map((slug) => places.find((p) => p.slug === slug)!);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div>
          <p className="text-sm tracking-widest text-cinnabar">免費 · 繁體 · 只談中國</p>
          <h1 className="mt-4 font-serif text-4xl text-ink md:text-6xl">把中國這張大地圖，收成走得動的幾天。</h1>
          <p className="mt-5 max-w-xl text-base text-ink-soft">
            山河紀是給繁體中文旅客的行程台：十二座城、高鐵走廊、住宿參考價、預算拆開來看。不接假訂房，不收手續費，排好的日子留在這部裝置。
          </p>
          <form
            className="mt-8 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              navigate({ to: "/places", search: { q, region: "全部", theme: "全部" } });
            }}
          >
            <label className="sr-only" htmlFor="q">
              搜尋城市
            </label>
            <input
              id="q"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="北京、山水、米粉、黃山…"
              className="h-12 flex-1 rounded-full border border-line bg-card px-5 text-base text-ink outline-none focus:border-ink"
            />
            <button type="submit" className={btnPrimary}>
              搜尋目的地
            </button>
          </form>
          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
            {["北京", "成都", "桂林", "西湖"].map((name) => (
              <button
                key={name}
                type="button"
                className="rounded-full border border-line bg-card px-3 py-2 hover:border-ink"
                onClick={() => navigate({ to: "/places", search: { q: name, region: "全部", theme: "全部" } })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <figure className="relative">
          <img
            src="/places/huangshan.jpg"
            alt="黃山雲海與松"
            className="aspect-[4/5] w-full rounded-card object-cover md:aspect-[3/4]"
          />
          <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-ink/85 px-4 py-3 text-sm text-paper">
            黃山 · 雲海不是每天都給，行程卻要每天都走得動。
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["12", "座城，從宮城到海島"],
            ["6", "條常用高鐵與航段估算"],
            ["0", "元手續費，付款不經過本站"],
          ].map(([n, label]) => (
            <div key={label} className="rounded-card border border-line bg-card px-5 py-4">
              <p className="font-serif text-4xl text-cinnabar">{n}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h2 className="font-serif text-3xl">先看這四座</h2>
          <Link to="/places" search={{ q: "", region: "全部", theme: "全部" }} className="text-sm text-cinnabar">
            全部城市
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-serif text-3xl">走得完的套裝</h2>
          <Link to="/packages" className="text-sm text-cinnabar">
            六條路線
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {packages.slice(0, 3).map((item) => (
            <Link key={item.id} to="/packages/$id" params={{ id: item.id }} className="rounded-card border border-line bg-card p-5 hover:border-ink">
              <p className="text-xs tracking-widest text-cinnabar">{item.days} 日 · {item.pace}</p>
              <h3 className="mt-2 font-serif text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm text-ink-soft">{item.summary}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm text-ink">
                看每日 <ArrowUpRight className="size-4" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <h2 className="font-serif text-3xl">從香港或台灣出發，先看這四張卡</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            { icon: Compass, title: "證件", text: "回鄉證、台胞證或護照免簽，政策常改，行前對官方。", slug: "first-time" },
            { icon: TrainFront, title: "高鐵", text: "西九龍可進廣東，長途班次以 12306 當日為準。", href: "/move" as const },
            { icon: Wallet, title: "支付", text: "掃碼為主，仍帶一點現金。八達通不能當內地交通卡。", slug: "first-time" },
            { icon: BookOpen, title: "季節", text: "國慶和五一人會突然變多。雲海和雪山不要賭。", slug: "calendar" },
          ].map((card) => {
            const inner = (
              <>
                <card.icon className="size-5 text-cinnabar" />
                <h3 className="mt-4 font-serif text-xl">{card.title}</h3>
                <p className="mt-2 text-sm text-muted">{card.text}</p>
              </>
            );
            if ("href" in card && card.href) {
              return (
                <Link key={card.title} to={card.href} className="rounded-card border border-line bg-card p-5">
                  {inner}
                </Link>
              );
            }
            return (
              <Link
                key={card.title}
                to="/guides/$slug"
                params={{ slug: card.slug! }}
                className="rounded-card border border-line bg-card p-5"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl gap-4 px-4 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-card bg-ink px-6 py-8 text-paper">
          <p className="text-sm text-paper/80">怎麼用</p>
          <ol className="mt-4 space-y-3 font-serif text-2xl">
            <li>1. 挑城，排好順序</li>
            <li>2. 給天數和人數</li>
            <li>3. 看預算拆成五項</li>
            <li>4. 存進行程，或交給助手改一版</li>
          </ol>
          <Link to="/plan" className={`${btnPrimary} mt-8`}>
            開始規劃
          </Link>
        </div>
        <div className="grid gap-3">
          {guides.slice(0, 3).map((guide) => (
            <Link key={guide.slug} to="/guides/$slug" params={{ slug: guide.slug }} className="rounded-card border border-line bg-card px-5 py-4">
              <p className="text-xs text-cinnabar">{guide.kicker} · {guide.minutes} 分鐘</p>
              <h3 className="mt-1 font-serif text-xl">{guide.title}</h3>
              <p className="mt-1 text-sm text-muted">{guide.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
