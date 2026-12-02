import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getPlace } from "@/lib/content";

const Input = z.object({
  from: z.string().max(20),
  days: z.number().int().min(1).max(18),
  travelers: z.number().int().min(1).max(12),
  style: z.enum(["省錢", "舒適", "寬裕"]),
  cities: z.array(z.string().max(40)).max(8),
  interests: z.string().max(400),
  draft: z.string().max(3500).optional(),
});

export const askJourney = createServerFn({ method: "POST" })
  .validator((data: unknown) => Input.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false as const, error: "這次環境沒有接上助手，仍可用「規劃」頁的本地行程。" };
    }

    const facts = data.cities
      .map((slug) => getPlace(slug))
      .filter((place) => place != null)
      .map((place) => {
        return `${place.name}（${place.region}）：${place.summary} 適合月份 ${place.bestMonths.join("、")}。避免：${place.avoid} 交通：${place.rail}${place.altitude ? ` 海拔：${place.altitude}` : ""}`;
      })
      .join("\n");

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 900,
        temperature: 0.5,
        messages: [
          {
            role: "system",
            content:
              "你是「山河紀」的行程編輯，只用繁體中文。你協助規劃中國境內旅遊，實用、具體、不談政治。票價與空房都是估算，要明講非即時庫存。提到高鐵時提醒核對 12306 的站名。若有高海拔，提醒量力。不要推薦翻牆或違法行為。不要使用簡體字。回答用短標題和條列，控制在 700 字內。",
          },
          {
            role: "user",
            content: `出發地：${data.from}
天數：${data.days}
人數：${data.travelers}
風格：${data.style}
想看：${data.interests || "沒有特別指定"}

城市資料：
${facts || "（使用者沒有點選站內城市）"}

已有草稿：
${data.draft || "（沒有）"}

請給一版走得動的每日安排、預算區間（人民幣）、以及兩項容易忽略的注意。`,
          },
        ],
      }),
    });

    if (!res.ok) {
      return { ok: false as const, error: `助手暫時沒有回應（${res.status}）。請稍後再試，或先用規劃頁。` };
    }
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "助手沒有寫下內容。" };
    return { ok: true as const, text };
  });
