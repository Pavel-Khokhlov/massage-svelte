import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = ({ params }: { params: any }) => {
  // Если lang нет в URL, используем 'en' по умолчанию
  const lang = params.lang ?? "ru";

  return {
    lang,
  };
};
