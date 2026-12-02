import { createFileRoute, Link } from "@tanstack/react-router";
import { guides } from "@/lib/content";

export const Route = createFileRoute("/guides")({ component: GuidesPage });

function GuidesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-cinnabar">指南</p>
      <h1 className="mt-2 font-serif text-4xl">行前六篇，夠用就好</h1>
      <div className="mt-8 grid gap-3">
        {guides.map((guide) => (
          <Link key={guide.slug} to="/guides/$slug" params={{ slug: guide.slug }} className="rounded-card border border-line bg-card px-5 py-4 hover:border-ink">
            <p className="text-xs text-cinnabar">
              {guide.kicker} · {guide.minutes} 分鐘
            </p>
            <h2 className="mt-1 font-serif text-2xl">{guide.title}</h2>
            <p className="mt-2 text-sm text-muted">{guide.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
