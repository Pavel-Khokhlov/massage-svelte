// src/routes/+layout.server.ts
import { error } from "@sveltejs/kit";
import { isLang, type Lang } from "#lib/i18n/common";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = ({ url }) => {
  const seg = url.pathname.split("/").filter(Boolean)[0];

  // /  → seg === undefined → ru
  // /en → seg === "en"      → en
  // /xx → seg === "xx"      → 404
  let lang: Lang = "ru";

  if (seg !== undefined) {
    if (!isLang(seg)) throw error(404, "Not found");
    lang = seg;
  }

  return { lang };
};
