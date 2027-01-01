import type { Handle } from "@sveltejs/kit/hooks";
import { isLang, type Lang } from "#lib/i18n/common";

// Пути статики, для которых ставим длинный кэш
const CACHE_RULES: Array<{ prefix: string; maxAge: number }> = [
  { prefix: "/fonts/", maxAge: 31536000 },       // 1 год — шрифты неизменяемы
  { prefix: "/avatars/", maxAge: 604800 },       // 7 дней — могут перезаписываться
  { prefix: "/backgrounds/", maxAge: 604800 },   // 7 дней
];

export const handle: Handle = async ({ event, resolve }) => {
  const seg = event.url.pathname.split("/").filter(Boolean)[0];
  const lang: Lang = seg !== undefined && isLang(seg) ? seg : "ru";

  event.locals.lang = lang;

  const response = await resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", lang),
  });

  // Кэширование статики
  const path = event.url.pathname;
  const rule = CACHE_RULES.find((r) => path.startsWith(r.prefix));
  if (rule && response.status === 200) {
    response.headers.set("Cache-Control", `public, max-age=${rule.maxAge}`);
  }

  return response;
};
