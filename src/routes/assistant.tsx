import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Prose, btnPrimary } from "@/components/bits";
import { askJourney } from "@/lib/assistant";
import { getPlace } from "@/lib/content";
import { buildPlan } from "@/lib/plan";
import { useTrips } from "@/lib/store";

export const Route = createFileRoute("/assistant")({ component: AssistantPage });

function AssistantPage() {
  const ask = useServerFn(askJourney);
  const draft = useTrips((s) => s);
  const [interests, setInterests] = useState("古城、吃、少一點趕路");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onAsk() {
    if (pending) return;
    setPending(true);
    setError("");
    const plan = buildPlan({
      cities: draft.cities,
      days: draft.days,
      travelers: draft.travelers,
      style: draft.style,
    });
    const outline = plan.days
      .map((day) => `第${day.day}日 ${day.title}：${day.blocks.join(" ")}`)
      .join("\n");
    try {
      const result = await ask({
        data: {
          from: draft.from,
          days: draft.days,
          travelers: draft.travelers,
          style: draft.style,
          cities: draft.cities,
          interests,
          draft: outline,
        },
      });
      if (result.ok) setText(result.text);
      else setError(result.error);
    } catch {
      setError("沒有連上助手。你仍可以在規劃頁改天數。");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="text-sm text-cinnabar">助手</p>
        <h1 className="mt-2 font-serif text-4xl">讓編輯口吻改一版</h1>
        <p className="mt-3 text-sm text-muted">
          會用你在規劃頁選好的城市。每次按鈕才送出，不會在你打字時一直問。回答當參考，票與簽證仍要自己核對。
        </p>
        <p className="mt-4 text-sm">
          目前城市：{draft.cities.map((slug) => getPlace(slug)?.name).filter(Boolean).join("、") || "還沒選"}
        </p>
        <p className="text-sm text-muted">
          {draft.days} 日 · {draft.travelers} 人 · {draft.style} · 從{draft.from}
        </p>
        <label className="mt-4 grid gap-2 text-sm">
          這趟想要什麼
          <textarea
            value={interests}
            onChange={(event) => setInterests(event.target.value)}
            maxLength={400}
            className="min-h-28 rounded-2xl border border-line bg-card px-4 py-3"
          />
        </label>
        <button type="button" className={`${btnPrimary} mt-4`} onClick={onAsk} disabled={pending || draft.cities.length === 0}>
          {pending ? "正在寫…" : "生成一版建議"}
        </button>
        {error ? <p className="mt-3 text-sm text-cinnabar">{error}</p> : null}
      </div>
      <div className="min-h-64 rounded-card border border-line bg-card p-5">
        {text ? (
          <Prose text={text} />
        ) : (
          <p className="text-sm text-muted">建議會出現在這裡。若助手沒有接上，回到規劃頁仍有完整的本地行程和預算。</p>
        )}
      </div>
    </div>
  );
}
