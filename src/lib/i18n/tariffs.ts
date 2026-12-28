import type { Lang } from "./common";

export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface Tariff {
  title: Localized;
  price: Localized;
  description: Localized;
  additional: LocalizedList;
  isPopular?: boolean;
}

export const tariffs: Tariff[] = [
  {
    title: { ru: `Тариф: "Индивидуальный"`, en: `Tariff: "Personal"` },
    price: { ru: "7000 руб", en: "7000 rub" },
    description: {
      ru: "Программа, тщательно подобранная под ваш запрос с учётом всех особенностей здоровья и самочувствия. Перед сеансом оцениваю зоны напряжения, уровень нагрузки, подбираю наиболее эффективные методы проработки.",
      en: "A program carefully tailored to your needs, taking into account all the specific features of your health and well‑being. Before the session, I assess the areas of tension and the level of load, and select the most effective methods of work.",
    },
    isPopular: false,
    additional: {
      ru: [
        "Длительность: 60 мин",
        "Подбор кабинета рядом",
        "Москва",
        "Запись по договоренности",
      ],
      en: [
        "Duration: 60 min",
        "Rental space near you",
        "Moscow",
        "Booking by appointment",
      ],
    },
  },
  {
    title: { ru: `Тариф: "Семейный"`, en: `Tariff: Family"` },
    price: { ru: "20000 руб", en: "20000 rub" },
    description: {
      ru: "Массаж для всей семьи — это удобный формат, когда массажист приезжает к вам домой. Не нужно никуда ехать и подстраиваться под чужое расписание: сеанс проходит в привычной обстановке, комфортной и для взрослых и для детей.",
      en: "A massage for the whole family is a convenient format when the massage therapist comes to your home. You don’t need to go anywhere or adjust to someone else’s schedule: the session takes place in a familiar environment that is comfortable for both adults and children.",
    },
    isPopular: true,
    additional: {
      ru: [
        "Выезд Москва и МО",
        "Взрослые и дети от 10 лет",
        "Стол и оборудование везу с собой",
        "Запись по договорённости",
      ],
      en: [
        "On-site visits in Moscow and the Moscow region",
        "Adults and children aged 10+",
        "I’m taking the table and equipment with me",
        "Booking by appointment",
      ],
    },
  },
  {
    title: { ru: `Тариф: "Перезагрузка тела"`, en: `Tariff: "Body Reset"` },
    price: { ru: "22000 руб", en: "22000 rub" },
    description: {
      ru: "Сначала мягкий прогрев и очищение кожи в хаммаме, затем глубокий массаж, который снимает напряжение в мышцах и возвращает лёгкость.",
      en: "First, gentle warming and skin cleansing in the hammam, then a deep massage that relieves muscle tension and restores lightness.",
    },
    isPopular: false,
    additional: {
      ru: [
        "Длительность: 120 мин",
        "Хаммам со скрабированием: 30 мин",
        "Массаж: 90 мин",
        "Москва, м. Динамо",
        "Взрослые",
        "Предварительная запись",
        "Оплата кабинет при бронировании",
      ],
      en: [
        "Duration: 120 min",
        "Hammam with body scrub: 30 min",
        "Massage: 90 min",
        "Moscow, Dinamo metro station",
        "Adults",
        "Advance booking required",
        "Payment is made at the booking"
      ],
    },
  },
];
