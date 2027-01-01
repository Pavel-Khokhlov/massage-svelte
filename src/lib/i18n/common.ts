// i18n.ts
export const LANGS = ["ru", "en"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANGS as readonly string[]).includes(v);
}

export function normalizeLang(v: unknown): Lang {
  return isLang(v) ? v : "ru";
}

export interface Title {
  [key: string]: string;
}

export interface Subtitle {
  [key: string]: string;
}

export interface TextString {
  [key: string]: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface StatItem {
  id: string;
  value: string | number; // число/символ — не переводится
  label: string; // переводится
}

export interface Dictionary {
  head: { title: string; description: string };
  brandName: string;
  title: Title;
  subtitle: Subtitle;
  links: NavLink[];
  buttons: TextString;
  cta: { href: string; label: string };
  statistics: StatItem[];
  burgerOpen: string;
  burgerClose: string;
  footer: {
    rights: string;
  };
  text: TextString;
}

export const translations: Record<Lang, Dictionary> = {
  ru: {
    head: {
      title: "Профессиональный массажист, 10+ | Москва и Московская область",
      description:
        "Услуги профессионального массажиста в Москве. Медицинское образование. От классического до миофасциального массажа. Выезд на дом. Опыт более 10 лет.",
    },
    brandName: "Павел Хохлов",
    title: {
      hero: "Профессиональный массажист",
      navigation: "Навигация",
      experience: "Опыт",
      contacts: "Контакты",
      tariffs: "Услуги и тарифы",
      process: "Как проходит сеанс",
      feedbacks: "Что говорят клиенты",
    },
    subtitle: {
      hero: "Помогаю снять напряжение, восстановиться после нагрузок и вернуть телу лёгкость — с заботой о вашем здоровье.",
      tariffs: "Выберите подходящий тариф — прозрачные цены и условия онлайн",
      experience: "Каждое место работы",
      process: "Четыре шага к свободному движению",
      feedbacks: "Реальные истории людей, которые доверились мне.",
    },
    links: [
      { href: "/#about", label: "Обо мне" },
      { href: "/#methods", label: "Методики" },
      { href: "/#tariffs", label: "Стоимость" },
      { href: "/#feedbacks", label: "Отзывы" },
      { href: "/#faq", label: "Вопросы" },
      { href: "/#session", label: "Сессия" },
    ],
    statistics: [
      { id: "experience", value: 2016, label: "опыт" },
      { id: "education", value: "Мед", label: "образование" },
      { id: "clients", value: "245+", label: "клиентов" },
    ],
    buttons: {
      write: "Написать",
      call: "Позвонить",
      booking: "Записаться через",
    },
    cta: { href: "/#contact", label: "Связаться" },
    burgerOpen: "Открыть меню",
    burgerClose: "Закрыть меню",
    footer: {
      rights: "Все права защищены.",
    },
    text: { heroBadge: "Ваш семейный массажист" },
  },
  en: {
    head: {
      title: "Professional massage therapist, 10+ | Moscow and Moscow region",
      description:
        "Professional massage in Moscow. Medically qualified therapist. Classic & myofascial massage. Home visits. 10+ years of experience.",
    },
    brandName: "Pavel Khokhlov",
    title: {
      hero: "Professional massage therapist",
      navigation: "Navigation",
      experience: "Jobs experience",
      contacts: "Contacts",
      tariffs: "Services and tariffs",
      process: "How the session goes",
      feedbacks: "What customers say",
    },
    subtitle: {
      hero: "They help relieve tension, recover from exertion and restore the body’s lightness — with care for your health.",
      tariffs: "Services and tariffs",
      experience: "Каждое место работы",
      process: "Four steps to free movement",
      feedbacks: "Real stories of people who trusted me.",
    },
    links: [
      { href: "/en/#about", label: "About" },
      { href: "/en/#methods", label: "Methods" },
      { href: "/en/#tariffs", label: "Tariffs" },
      { href: "/en/#feedbacks", label: "Feedbacks" },
      { href: "/en/#faq", label: "Faq" },
      { href: "/en/#session", label: "Session" },
    ],
    statistics: [
      { id: "experience", value: 2016, label: "experience" },
      { id: "education", value: "Med", label: "education" },
      { id: "clients", value: "245+", label: "clients" },
    ],
    buttons: { write: "Write", call: "Call", booking: "Book in" },
    cta: { href: "/en/#contact", label: "Contact me" },
    burgerOpen: "Open menu",
    burgerClose: "Close menu",
    footer: {
      rights: "All rights reserved.",
    },
    text: { heroBadge: "Your family massage therapist" },
  },
};

/** Возвращает словарь для языка, с фолбэком на ru */
export function getDict(lang: string | undefined): Dictionary {
  return lang && isLang(lang) ? translations[lang] : translations.ru;
}
