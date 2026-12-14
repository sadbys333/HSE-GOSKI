export interface Skipass {
  adultDay: number;
  childDay: number;
  seasonStart: string;
  seasonEnd: string;
  note?: string;
}

export interface Trails {
  green: number;
  blue: number;
  red: number;
  black: number;
  totalKm: number;
  mapImage: string;
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Resort {
  slug: string;
  name: string;
  region: string;
  rating: number;
  image: string;
  trails: Trails;
  skipass: Skipass;
  reviews: Review[];
  highlights: string[];
}

export const resorts: Resort[] = [
  {
    slug: "roza-khutor",
    name: "Роза Хутор",
    region: "Краснодарский край",
    rating: 4.7,
    image: "https://7d9e88a8-f178-4098-bea5-48d960920605.selcdn.net/886de880-d89a-4f8d-82fe-8f36dbf218ef/",
    trails: {
      green: 12,
      blue: 28,
      red: 22,
      black: 8,
      totalKm: 70,
      mapImage: "/images/roza-map.svg",
    },
    skipass: {
      adultDay: 4500,
      childDay: 3200,
      seasonStart: "2024-12-05",
      seasonEnd: "2025-04-15",
      note: "Ночные катания по пятницам",
    },
    reviews: [
      {
        author: "Алексей С.",
        rating: 5,
        text: "Отличные трассы и современные лифты. Рекомендую!",
        date: "2024-01-15",
      },
      {
        author: "Мария П.",
        rating: 4,
        text: "Красивые виды, но в выходные много очередей.",
        date: "2024-02-10",
      },
    ],
    highlights: ["Современные лифты", "Сноупарк", "Ночные катания"],
  },
  {
    slug: "elbrus",
    name: "Эльбрус",
    region: "Карчаево-Черкесия",
    rating: 4.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiHuImYXilTn2ecON7wrYmmOtGBnWoYMq9ZUOUr3pUyw&s=10",
    trails: {
      green: 8,
      blue: 15,
      red: 12,
      black: 5,
      totalKm: 40,
      mapImage: "/images/elbrus-map.svg",
    },
    skipass: {
      adultDay: 2500,
      childDay: 1800,
      seasonStart: "2024-12-10",
      seasonEnd: "2025-05-01",
    },
    reviews: [
      {
        author: "Сергей К.",
        rating: 5,
        text: "Восхитительные виды на Эльбрус, отличные трассы.",
        date: "2024-01-20",
      },
    ],
    highlights: ["Высокогорье", "Виды на Эльбрус", "Длинный сезон"],
  },
  {
    slug: "sheregesh",
    name: "Шерегеш",
    region: "Кемеровская область",
    rating: 4.6,
    image: "https://img.geliophoto.com/sheregesh/00_sheregesh.jpg",
    trails: {
      green: 15,
      blue: 30,
      red: 25,
      black: 10,
      totalKm: 80,
      mapImage: "/images/sheregesh-map.svg",
    },
    skipass: {
      adultDay: 2200,
      childDay: 1500,
      seasonStart: "2024-11-20",
      seasonEnd: "2025-04-20",
      note: "Самый длинный сезон в России",
    },
    reviews: [
      {
        author: "Ольга М.",
        rating: 5,
        text: "Отличный снег и приветливый персонал.",
        date: "2024-01-25",
      },
      {
        author: "Дмитрий Л.",
        rating: 4,
        text: "Хорошие трассы для начинающих.",
        date: "2024-02-05",
      },
    ],
    highlights: ["Пудровый снег", "Длинный сезон", "Доступные цены"],
  },
  {
    slug: "akbulak",
    name: "Акбулак",
    region: "Оренбургская область",
    rating: 4.2,
    image: "https://img.pac.ru/resorts/213169/491607/big/FA8ED9017F000101225451B7A0C2BB49.jpg",
    trails: {
      green: 10,
      blue: 20,
      red: 15,
      black: 5,
      totalKm: 50,
      mapImage: "/images/akbulak-map.svg",
    },
    skipass: {
      adultDay: 1800,
      childDay: 1200,
      seasonStart: "2024-12-20",
      seasonEnd: "2025-03-10",
    },
    reviews: [
      {
        author: "Ирина В.",
        rating: 4,
        text: "Уютный курорт для семейного отдыха.",
        date: "2024-01-30",
      },
    ],
    highlights: ["Семейный отдых", "Доступные цены"],
  },
  {
    slug: "abzakovo",
    name: "Абзаково",
    region: "Респ. Башкортостан",
    rating: 4.4,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkIxNNTNQ_1uKE7Dwqn67_fHcDLBpgbYhCfRldzFHfyA&s=10",
    trails: {
      green: 12,
      blue: 24,
      red: 18,
      black: 6,
      totalKm: 60,
      mapImage: "/images/abzakovo-map.svg",
    },
    skipass: {
      adultDay: 2100,
      childDay: 1400,
      seasonStart: "2024-12-15",
      seasonEnd: "2025-03-20",
    },
    reviews: [
      {
        author: "Виталий Н.",
        rating: 4,
        text: "Хороший курорт у дома, отличные трассы.",
        date: "2024-02-12",
      },
    ],
    highlights: ["Сноуборд-парк", "Ночные катания", "Доступность"],
  },
];