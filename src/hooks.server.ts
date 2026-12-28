import type { Handle } from "@sveltejs/kit/hooks";
import { isLang, type Lang } from "#lib/i18n/common";

export const handle: Handle = async ({ event, resolve }) => {
  const seg = event.url.pathname.split("/").filter(Boolean)[0];
  const lang: Lang = seg !== undefined && isLang(seg) ? seg : "ru";

  event.locals.lang = lang;

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", lang)
  });
};
