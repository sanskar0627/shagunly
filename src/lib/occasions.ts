import type { Occasion } from "@/lib/db/schema";

export type OccasionConfig = {
  key: Occasion;
  label: { en: string; hi: string };
  emoji: string;
  invite: { en: string; hi: string };
  defaultFunctions: string[];
  gifts: boolean;
  wishlist: boolean;
  theme: "classic" | "condolence";
};

export const OCCASION_CONFIG: Record<Occasion, OccasionConfig> = {
  wedding: {
    key: "wedding",
    label: { en: "Wedding", hi: "विवाह" },
    emoji: "💍",
    invite: {
      en: "request the honour of your presence and blessings at the wedding of",
      hi: "आपको सपरिवार सादर आमंत्रित करते हैं, शुभ विवाह में",
    },
    defaultFunctions: ["Haldi", "Mehendi", "Sangeet", "Shaadi", "Reception"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  anuprashan: {
    key: "anuprashan",
    label: { en: "Annaprashan", hi: "अन्नप्राशन" },
    emoji: "🍚",
    invite: {
      en: "invite you to bless our little one at the Annaprashan of",
      hi: "आपको सादर आमंत्रित करते हैं, अन्नप्राशन संस्कार में",
    },
    defaultFunctions: ["Puja", "Bhoj"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  naamkaran: {
    key: "naamkaran",
    label: { en: "Naamkaran", hi: "नामकरण" },
    emoji: "👶",
    invite: {
      en: "invite you to bless our little one at the Naamkaran of",
      hi: "आपको सादर आमंत्रित करते हैं, नामकरण संस्कार में",
    },
    defaultFunctions: ["Puja", "Bhoj"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  mundan: {
    key: "mundan",
    label: { en: "Mundan", hi: "मुंडन" },
    emoji: "🪔",
    invite: {
      en: "invite you to bless our little one at the Mundan of",
      hi: "आपको सादर आमंत्रित करते हैं, मुंडन संस्कार में",
    },
    defaultFunctions: ["Mundan", "Bhoj"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  griha_pravesh: {
    key: "griha_pravesh",
    label: { en: "Griha Pravesh", hi: "गृह प्रवेश" },
    emoji: "🏡",
    invite: {
      en: "invite you to bless our new home at the Griha Pravesh of",
      hi: "आपको सादर आमंत्रित करते हैं, गृह प्रवेश में",
    },
    defaultFunctions: ["Puja", "Bhoj"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  birthday: {
    key: "birthday",
    label: { en: "Birthday", hi: "जन्मदिन" },
    emoji: "🎂",
    invite: {
      en: "invite you to celebrate the birthday of",
      hi: "आपको सादर आमंत्रित करते हैं, जन्मदिन के उत्सव में",
    },
    defaultFunctions: ["Celebration"],
    gifts: true,
    wishlist: true,
    theme: "classic",
  },
  condolence: {
    key: "condolence",
    label: { en: "Prayer Meet", hi: "श्रद्धांजलि सभा" },
    emoji: "🕯️",
    invite: {
      en: "with heavy hearts, invite you to a prayer meet in loving memory of",
      hi: "भारी मन से आपको आमंत्रित करते हैं, श्रद्धांजलि सभा में, स्वर्गीय",
    },
    defaultFunctions: ["Prayer Meet"],
    gifts: false,
    wishlist: false,
    theme: "condolence",
  },
};

export const OCCASION_LIST = Object.values(OCCASION_CONFIG);
