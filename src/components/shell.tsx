import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTrips } from "@/lib/store";

const LINKS = [
  { to: "/places", label: "目的地" },
  { to: "/packages", label: "套裝" },
  { to: "/stays", label: "住宿" },
  { to: "/move", label: "交通" },
  { to: "/guides", label: "指南" },
  { to: "/plan", label: "規劃" },
  { to: "/assistant", label: "助手" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const unsub = useTrips.persist.onFinishHydration(() => {
      useTrips.setState({ hydrated: true });
    });
    void useTrips.persist.rehydrate();
    return unsub;
  }, []);

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-cinnabar font-serif text-sm text-paper">
              紀
            </span>
            <span className="font-serif text-xl tracking-wide text-ink">山河紀</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 lg:flex">
            {LINKS.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-3 py-2 text-sm ${active ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-deep"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/trips"
              className={`hidden h-10 items-center rounded-full border px-4 text-sm sm:inline-flex ${pathname === "/trips" ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink"}`}
            >
              我的行程
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card lg:hidden"
              aria-label={open ? "關閉選單" : "打開選單"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <div className="border-t border-line bg-card px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              {LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-base text-ink hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/trips"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base text-ink hover:bg-paper"
              >
                我的行程
              </Link>
            </div>
          </div>
        ) : null}
      </header>
      <main>{children}</main>
      <footer className="no-print mt-16 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl">山河紀</p>
            <p className="mt-3 max-w-sm text-sm text-muted">
              免費、開源的繁體中文中國行程站。參考價不是訂房系統，付款不經過這裡。行程存在你這部裝置。
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-ink">去看看</p>
            <div className="mt-3 grid gap-2 text-muted">
              <Link to="/places" search={{ q: "", region: "全部", theme: "全部" }} className="hover:text-ink">
                十二座城
              </Link>
              <Link to="/plan" className="hover:text-ink">
                自己排
              </Link>
              <Link to="/guides/$slug" params={{ slug: "first-time" }} className="hover:text-ink">
                第一次去
              </Link>
            </div>
          </div>
          <div className="text-sm text-muted">
            <p className="font-medium text-ink">說明</p>
            <p className="mt-3">
              產品範圍受開源旅行平台 TravelGrid 啟發，程式與文字獨立撰寫，只談中國、只用繁體。票價、班次、簽證政策出發前請再核對官方來源。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
