/**
 * ВСЕ РАБОТЫ ЗДЕСЬ
 * =========================================================
 * Сайт пустой — это нормально. Работы появятся, когда вы их добавите.
 *
 * ЧТОБЫ ДОБАВИТЬ РАБОТУ:
 * 1. Положите обложку в папку assets/covers/ (например, coffee-1.jpg).
 * 2. Положите видео в папку assets/video/ (если видеоType: "mp4").
 * 3. Скопируйте блок-пример ниже (без символов // в начале строк).
 * 4. Поменяйте значения на свои.
 * 5. Сохраните файл и обновите страницу — карточка появится сама.
 *
 * Ничего в других файлах менять не нужно.
 * Новые категории тоже не нужно нигде регистрировать:
 * фильтры на сайте создаются автоматически.
 *
 * ПОЛЯ:
 *   id            — уникальный номер (1, 2, 3...)
 *   title         — название работы
 *   client        — для кого сделано (название клиента)
 *   category      — код категории латиницей (coffee, barber, fitness...)
 *   categoryLabel — как категория называется на сайте («Кофейни»)
 *   duration      — длительность ролика («0:18»)
 *   ratio         — «4:5» для роликов под ленту, иначе 9:16 (необязательно)
 *   cover         — путь к обложке (assets/covers/файл.jpg)
 *   videoUrl      — ссылка на видео (YouTube, VK или файл .mp4)
 *   videoType     — "youtube" | "vk" | "mp4"
 *   description   — короткое описание (необязательно)
 *   featured      — true, если работа должна быть первой (необязательно)
 *   date          — дата «2026-12-01» (необязательно)
 */

const WORKS = [
  {
    id: 1,
    title: "Полчаса на себя",
    client: "Северный · демо",
    category: "coffee",
    categoryLabel: "Кофейни",
    duration: "0:17",
    ratio: "4:5",
    cover: "assets/covers/coffee-severny.jpg",
    videoUrl: "assets/video/coffee-severny-45.mp4",
    videoType: "mp4",
    description: "Демо-концепт на стоковых кадрах: тихий ритуал одного гостя, 4:5 для ленты.",
    featured: true,
    date: "2026-12-06",
  },
  {
    id: 2,
    title: "Сорок минут без телефона",
    client: "Грани · демо",
    category: "barber",
    categoryLabel: "Барбершопы",
    duration: "0:17",
    ratio: "4:5",
    cover: "assets/covers/barber-grani.jpg",
    videoUrl: "assets/video/barber-grani-45.mp4",
    videoType: "mp4",
    description: "Демо-концепт на стоковых кадрах: тишина, ножницы, один гость. 4:5 для ленты.",
    featured: false,
    date: "2026-12-07",
  },
  {
    id: 3,
    title: "Пока хлеб тёплый",
    client: "Корка · демо",
    category: "bakery",
    categoryLabel: "Пекарни",
    duration: "0:17",
    ratio: "4:5",
    cover: "assets/covers/bakery-korka.jpg",
    videoUrl: "assets/video/bakery-korka-45.mp4",
    videoType: "mp4",
    description: "Демо-концепт на стоковых кадрах: утро в пекарне до открытия, один батон, тёплая корка. 4:5 для ленты.",
    featured: false,
    date: "2026-12-08",
  },
  // ── ПРИМЕР (уберите // в начале строки, чтобы включить) ──────────────
  // {
  //   id: 2,
  //   title: "Ролик для кофейни",
  //   client: "Кофейня «Утро»",
  //   category: "coffee",
  //   categoryLabel: "Кофейни",
  //   duration: "0:18",
  //   ratio: "4:5",
  //   cover: "assets/covers/coffee-1.jpg",
  //   videoUrl: "assets/video/coffee-1.mp4",
  //   videoType: "mp4",
  //   description: "Динамичная нарезка для Reels и сторис.",
  //   featured: false,
  //   date: "2026-12-01",
  // },
  // ────────────────────────────────────────────────────────────────────
];
