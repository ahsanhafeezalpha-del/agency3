/**
 * Portfolio projects for the Work section.
 *
 * Single source of truth — to add a project later, append one object to
 * `projects`. Categories are derived automatically for the filter UI; reuse an
 * existing `category` string to group under it, or use a new one to create a
 * new category. `category` values are compared case-insensitively.
 */

export interface Project {
  /** Stable id/slug. */
  slug: string;
  /** Display title. */
  name: string;
  /** Filter category, e.g. "Fitness", "E-commerce". */
  category: string;
  /** One-line description. */
  description: string;
  /** Preview image (remote Cloudinary URL allowed). */
  image: string;
  imageAlt?: string;
  /** Live site URL (if any). */
  url?: string;
  /** Label for the primary link, defaults to "Live site". */
  urlLabel?: string;
  /** Optional source-code URL (e.g. GitHub release). */
  sourceUrl?: string;
  /** Optional demo video URL. */
  videoUrl?: string;
}

export const projects: Project[] = [
  /* 1 — real estate */
  {
    slug: "real-estate",
    name: "Real Estate",
    category: "Real Estate",
    description:
      "Real estate platform for browsing listings, with search, property details and a clean, conversion-focused experience.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234830.png",
    url: "https://real-estate-kappa-gules-83.vercel.app/",
  },

  /* 2 — fitness */
  {
    slug: "mindora",
    name: "Mindora",
    category: "Fitness",
    description: "Fitness project — workouts, tracking and a motivating member experience.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234803.png",
    url: "https://mindora-ashy.vercel.app/",
  },

  /* 3 — chinese food */
  {
    slug: "chinese-food",
    name: "Chinese Food",
    category: "Food",
    description: "Chinese food ordering site with menu, cart and a fast, appetizing UI.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234906.png",
    url: "https://chinfood.vercel.app/",
  },

  /* 4 — pizza */
  {
    slug: "pizza",
    name: "Pizza",
    category: "Food",
    description: "Pizza ordering project with menu, customization and checkout.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234743.png",
    url: "https://pizza-psi-eight.vercel.app/",
  },

  /* 5 — personal portfolio */
  {
    slug: "personify",
    name: "Personal Portfolio",
    category: "Portfolio",
    description: "Personal portfolio site showcasing work, profile and contact.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234716.png",
    url: "https://personify-seven.vercel.app/",
    urlLabel: "Live portfolio",
  },

  /* 7 — mobile e-commerce */
  {
    slug: "mobilehub",
    name: "Mobile E-commerce",
    category: "E-commerce",
    description:
      "Complete mobile e-commerce app with admin panel, cart and buying features.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323855/Screenshot_2026-12-03_234959.png",
    url: "https://mobilehub-nine.vercel.app/",
  },

  /* 8 — fitness 2nd */
  {
    slug: "fitness-center",
    name: "Fitness Center",
    category: "Fitness",
    description: "Fitness project — second take, gym/fitness-center experience.",
    image:
      "https://res.cloudinary.com/etod5oub/image/upload/v1796323854/Screenshot_2026-12-03_234932.png",
    url: "https://fitnessecenter.vercel.app/",
  },

  /* LMS — EduMarket */
  {
    slug: "edumarket",
    name: "EduMarket",
    category: "Education",
    description: "LMS (learning management system) — courses, learning and marketplace.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765044833/adrn23zymybkpv1ayb2s.png",
    url: "https://edu-front-end-xi.vercel.app/",
  },

  /* Video streaming — tunein */
  {
    slug: "tunein",
    name: "tunein",
    category: "Video Streaming",
    description: "Video streaming platform, just like YouTube.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765089485/Screenshot_2025-12-07_113612_qoy8ot.png",
    url: "https://tune-in-frontend.vercel.app/",
  },

  /* Chatbot — quickgpt */
  {
    slug: "quickgpt",
    name: "quickgpt",
    category: "AI / Chatbot",
    description: "Chatbot project — quick GPT-style conversational AI.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/v1772795753/Screenshot_2026-03-06_161242_d4viu4.png",
    url: "https://complete-quick-gpt.vercel.app/",
  },

  /* Uber-like ride platform */
  {
    slug: "uberlike",
    name: "Uber-like Ride Platform",
    category: "Mobility",
    description: "Uber-like ride-hailing platform.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765101678/Screenshot_2025-12-07_145908_ljclvd.png",
    url: "https://uber-frontend-navy.vercel.app/",
  },

  /* Healthcare mobile app — HealthHarbour */
  {
    slug: "healthharbour",
    name: "HealthHarbour",
    category: "Healthcare",
    description: "Healthcare mobile app.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/c_crop,w_1080,h_608,ar_16:9/v1765124077/title_w4xblq.jpg",
    sourceUrl: "https://github.com/AhsanHafeez-dev/HealthHarbour/releases/tag/trial",
    urlLabel: "Download (trial release)",
  },

  /* Desktop game — Geometry Wars */
  {
    slug: "geometry-wars",
    name: "Geometry Wars",
    category: "Gaming",
    description: "Desktop arcade game.",
    image:
      "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765125510/Screenshot_2025-12-07_213619_ckyldp.png",
    videoUrl:
      "https://res.cloudinary.com/dpsqzixmj/video/upload/v1765157153/Screen_Recording_2025-12-08_062159_un2lwa.mp4",
    urlLabel: "Watch demo",
  },
];

/** All distinct categories, sorted, with "All" first. */
export function getCategories(items: Project[] = projects): string[] {
  const set = new Set<string>();
  for (const p of items) set.add(p.category);
  return ["All", ...[...set].sort((a, b) => a.localeCompare(b))];
}

export const PROJECT_CATEGORIES = getCategories();
