import {
  type Place,
  type Style,
  formatDuration,
  getPlace,
  legBetween,
} from "@/lib/content";

export type DayItem = {
  day: number;
  city: string;
  title: string;
  blocks: string[];
  sleep: string;
};

export type Budget = {
  lodging: number;
  food: number;
  tickets: number;
  local: number;
  intercity: number;
  total: number;
  perPerson: number;
  rooms: number;
  nights: number;
};

export type PlanResult = {
  days: DayItem[];
  budget: Budget;
  warnings: string[];
  legs: { from: string; to: string; mode: string; minutes: number; fare: number }[];
};

const FOOD: Record<Style, number> = { 省錢: 0.72, 舒適: 1, 寬裕: 1.5 };
const TICKET: Record<Style, number> = { 省錢: 0.65, 舒適: 1, 寬裕: 1.15 };
const LOCAL: Record<Style, number> = { 省錢: 0.85, 舒適: 1, 寬裕: 1.35 };

export function buildPlan(input: {
  cities: string[];
  days: number;
  travelers: number;
  style: Style;
}): PlanResult {
  const warnings: string[] = [];
  const cities = input.cities.filter((slug, index, all) => getPlace(slug) && all.indexOf(slug) === index);
  const travelers = Math.min(12, Math.max(1, Math.round(input.travelers || 1)));
  const style = input.style;

  if (!cities.length) {
    warnings.push("先選至少一座城市。");
    return { days: [], budget: emptyBudget(), warnings, legs: [] };
  }

  let totalDays = Math.min(18, Math.max(1, Math.round(input.days || 1)));
  let alloc: number[];
  if (totalDays < cities.length) {
    alloc = cities.map(() => 1);
    totalDays = cities.length;
    warnings.push(`天數比城市少，已改成每城一日，共 ${totalDays} 日。想再短就減城。`);
  } else {
    const base = Math.floor(totalDays / cities.length);
    const rem = totalDays % cities.length;
    alloc = cities.map((_, i) => base + (i < rem ? 1 : 0));
  }

  const days: DayItem[] = [];
  const legs: PlanResult["legs"] = [];
  let cursor = 1;
  cities.forEach((slug, index) => {
    const place = getPlace(slug)!;
    if (index > 0) {
      const leg = legBetween(cities[index - 1], slug);
      legs.push({ from: cities[index - 1], to: slug, ...leg });
    }
    for (let n = 0; n < alloc[index]; n += 1) {
      const template = place.rhythm[n % place.rhythm.length];
      const blocks = [...template.blocks];
      if (n === 0 && index > 0) {
        const leg = legs[legs.length - 1];
        blocks.unshift(
          `移動：自上一站乘${leg.mode}，約 ${formatDuration(leg.minutes)}，參考 ${Math.round(leg.fare)} 元人民幣／人。`,
        );
      }
      if (place.altitude && n === 0) blocks.push(place.altitude);
      days.push({
        day: cursor,
        city: place.slug,
        title: n === 0 && index > 0 ? `${place.name}・抵達` : `${place.name}・${template.title}`,
        blocks,
        sleep: place.name,
      });
      cursor += 1;
    }
  });

  const rooms = Math.max(1, Math.ceil(travelers / 2));
  let lodging = 0;
  let food = 0;
  let tickets = 0;
  let local = 0;
  cities.forEach((slug, index) => {
    const place = getPlace(slug)!;
    const nights = alloc[index];
    lodging += place.lodge[style] * nights * rooms;
    food += place.foodDay * FOOD[style] * nights * travelers;
    tickets += place.tickets * TICKET[style] * travelers;
    local += place.local * LOCAL[style] * nights * travelers;
  });
  const intercity = legs.reduce((sum, leg) => sum + leg.fare * travelers, 0);
  const total = lodging + food + tickets + local + intercity;

  if (cities.some((slug) => getPlace(slug)?.altitude)) {
    warnings.push("行程含高海拔城市，第一晚放慢，不適就不要再往高處走。");
  }

  return {
    days,
    legs,
    warnings,
    budget: {
      lodging: Math.round(lodging),
      food: Math.round(food),
      tickets: Math.round(tickets),
      local: Math.round(local),
      intercity: Math.round(intercity),
      total: Math.round(total),
      perPerson: Math.round(total / travelers),
      rooms,
      nights: totalDays,
    },
  };
}

function emptyBudget(): Budget {
  return {
    lodging: 0,
    food: 0,
    tickets: 0,
    local: 0,
    intercity: 0,
    total: 0,
    perPerson: 0,
    rooms: 1,
    nights: 0,
  };
}

export function packingList(cities: string[], month: number): string[] {
  const items = ["證件與訂單截圖", "轉換插頭（中國用兩腳或三腳扁插）", "常用藥與口罩", "薄外套"];
  const selected = cities.map((slug) => getPlace(slug)).filter((p): p is Place => Boolean(p));
  if (selected.some((p) => p.altitude || p.themes.includes("山岳"))) {
    items.push("防滑鞋", "薄羽絨或抓絨（山上風大）", "墨鏡與潤唇膏");
  }
  if (selected.some((p) => p.themes.includes("海島") || ["shanghai", "xiamen", "guilin"].includes(p.slug))) {
    items.push("雨具");
  }
  if (month >= 6 && month <= 9) items.push("透氣衣物", "防曬");
  if (month <= 2 || month >= 11 || selected.some((p) => p.slug === "beijing")) items.push("保暖內層");
  if (selected.some((p) => p.themes.includes("美食"))) items.push("腸胃藥，辣的城市先從微辣試");
  return items;
}

export function tripTitle(cities: string[], days: number): string {
  const names = cities.map((slug) => getPlace(slug)?.name).filter(Boolean);
  if (!names.length) return "未命名行程";
  if (names.length === 1) return `${names[0]} ${days} 日`;
  return `${names[0]}到${names[names.length - 1]} ${days} 日`;
}
