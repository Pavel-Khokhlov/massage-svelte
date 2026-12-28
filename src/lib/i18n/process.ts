import type { Lang } from "./common";

export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface ProcessStep {
  n: string;
  title: Localized;
  text: Localized;
}

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: { ru: "Общение", en: "Conversation" },
    text: {
      ru: "Обсуждаем жалобы, образ жизни и перенесённые травмы. Уточняю противопоказания.",
      en: "We discuss your complaints, lifestyle, and past injuries. I clarify any contraindications.",
    },
  },
  {
    n: "02",
    title: { ru: "Диагностика", en: "Assessment" },
    text: {
      ru: "Тесты подвижности и осмотр осанки. Нахожу ограничения, которые не видны «на глаз».",
      en: "Mobility tests and posture examination. I identify restrictions that are not visible to the naked eye.",
    },
  },
  {
    n: "03",
    title: { ru: "Работа с фасцией", en: "Fascia Work" },
    text: {
      ru: "Медленные, глубокие техники релиза. Темп подбирается под вашу чувствительность.",
      en: "Slow, deep release techniques. The pace is adjusted to your sensitivity.",
    },
  },
  {
    n: "04",
    title: { ru: "Рекомендации", en: "Recommendations" },
    text: {
      ru: "Простые упражнения на дом и план поддерживающих сеансов, если они нужны.",
      en: "Simple home exercises and a plan of maintenance sessions, if needed.",
    },
  },
];
