import { createFileRoute, Link } from "@tanstack/react-router";
import { btnGhost } from "@/components/bits";
import { getGuide, guides } from "@/lib/content";

export const Route = createFileRoute("/guides_/$slug")({ component: GuidePage });

function GuidePage() {
  const { slug } = Route.useParams();
  const guide = getGuide(slug);
  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-3xl">沒有這篇</h1>
        <Link to="/guides" className={`${btnGhost} mt-6`}>
          回指南
        </Link>
      </div>
    );
  }
  const more = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-cinnabar">
        {guide.kicker} · {guide.minutes} 分鐘
      </p>
      <h1 className="mt-2 font-serif text-4xl">{guide.title}</h1>
      <p className="mt-4 text-ink-soft">{guide.summary}</p>
      <div className="mt-8 space-y-8">
        {guide.sections.map((section) => (
          <section key={section.h}>
            <h2 className="font-serif text-2xl">{section.h}</h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-ink-soft">
              {section.p.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-10 border-t border-line pt-6">
        <p className="text-sm text-muted">接著讀</p>
        <div className="mt-3 grid gap-2">
          {more.map((item) => (
            <Link key={item.slug} to="/guides/$slug" params={{ slug: item.slug }} className="text-sm text-ink hover:text-cinnabar">
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
