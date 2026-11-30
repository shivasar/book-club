export type CoverTone = "plum" | "sage" | "terracotta" | "navy" | "gold";

export type PreviewBook = {
  slug: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  rating: number;
  tone: CoverTone;
  hook: string;
  description: string;
};

export const previewBooks: PreviewBook[] = [
  {
    slug: "the-garden-between-pages",
    title: "The Garden Between Pages",
    author: "Mira Vale",
    genre: "Literary fiction",
    year: 2026,
    rating: 4.8,
    tone: "plum",
    hook: "A story about the small places we find our way back to.",
    description:
      "A quiet neighborhood, an overlooked garden, and a collection of stories bring a group of strangers together. This fictional book is here to preview the reading experience.",
  },
  {
    slug: "a-map-of-small-things",
    title: "A Map of Small Things",
    author: "Asha Rowan",
    genre: "Contemporary",
    year: 2025,
    rating: 4.6,
    tone: "sage",
    hook: "Sometimes the longest journey starts close to home.",
    description:
      "A collection of tiny discoveries becomes a map for a much bigger journey. This fictional title is part of the site preview.",
  },
  {
    slug: "the-last-tea-house",
    title: "The Last Tea House",
    author: "Leena Moss",
    genre: "Mystery",
    year: 2025,
    rating: 4.5,
    tone: "terracotta",
    hook: "Every table has a story, and one has a secret.",
    description:
      "An unexpected letter arrives at a neighborhood tea house, inviting its regulars to solve a gentle mystery. This fictional title is part of the site preview.",
  },
  {
    slug: "under-the-same-moon",
    title: "Under the Same Moon",
    author: "Noah Linden",
    genre: "Literary fiction",
    year: 2024,
    rating: 4.7,
    tone: "navy",
    hook: "A tender story of finding connection across the distance.",
    description:
      "Two old friends write their way through a year of change, finding that a little distance can reveal a lot. This fictional title is part of the site preview.",
  },
  {
    slug: "when-the-rain-stops",
    title: "When the Rain Stops",
    author: "Iris Sen",
    genre: "Contemporary",
    year: 2024,
    rating: 4.4,
    tone: "gold",
    hook: "A hopeful beginning after an unexpected pause.",
    description:
      "A rainy season gives one small town a chance to slow down and start again. This fictional title is part of the site preview.",
  },
];

export const featuredBook = previewBooks[0];

export type PostType = "Currently reading" | "Quote" | "Discussion" | "Review";

export type PreviewPost = {
  slug: string;
  type: PostType;
  author: string;
  initials: string;
  title: string;
  body: string;
  book: PreviewBook;
  likes: number;
  comments: number;
};

export const previewPosts: PreviewPost[] = [
  {
    slug: "the-places-we-return-to",
    type: "Discussion",
    author: "Maya R.",
    initials: "MR",
    title: "What makes a place feel like home?",
    body: "The garden in this sample story made me think about the little places we return to. What kind of setting stays with you after the last page?",
    book: previewBooks[0],
    likes: 24,
    comments: 8,
  },
  {
    slug: "a-slow-sunday-read",
    type: "Currently reading",
    author: "Sam K.",
    initials: "SK",
    title: "A slow Sunday kind of read",
    body: "Saving this one for a quiet afternoon and a very large cup of tea. The idea of finding wonder in ordinary things is exactly what I needed.",
    book: previewBooks[1],
    likes: 18,
    comments: 4,
  },
  {
    slug: "favorite-kind-of-mystery",
    type: "Review",
    author: "Anika P.",
    initials: "AP",
    title: "A mystery with a little warmth",
    body: "I love a story that gives its characters room to breathe. This sample pick looks like the perfect mix of curiosity and comfort.",
    book: previewBooks[2],
    likes: 16,
    comments: 3,
  },
  {
    slug: "a-thought-to-keep",
    type: "Quote",
    author: "Jo L.",
    initials: "JL",
    title: "A thought to keep",
    body: "Sometimes the smallest stories make the most room for us. This is an original sample thought, not a quotation from a real book.",
    book: previewBooks[3],
    likes: 12,
    comments: 2,
  },
];

export type PreviewEvent = {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: string;
  description: string;
  book?: PreviewBook;
};

export const previewEvents: PreviewEvent[] = [
  {
    slug: "pages-and-chai",
    title: "Pages & Chai: Book Discussion",
    date: "2026-12-05",
    time: "6:00 PM IST",
    location: "Online gathering",
    type: "Book discussion",
    description:
      "Bring a warm drink and your favorite thoughts from this week's sample read. This event is fictional and cannot be booked.",
    book: previewBooks[0],
  },
  {
    slug: "the-silent-reading-hour",
    title: "The Silent Reading Hour",
    date: "2026-12-12",
    time: "11:00 AM IST",
    location: "Online gathering",
    type: "Reading hour",
    description:
      "A quiet hour to read alongside other book lovers. This is a sample event, not a scheduled meeting.",
  },
  {
    slug: "stories-over-coffee",
    title: "Stories Over Coffee",
    date: "2026-12-19",
    time: "5:00 PM IST",
    location: "Venue to be announced",
    type: "Community meetup",
    description:
      "An easygoing conversation about the books we cannot stop thinking about. This is a fictional event for the preview.",
  },
];

export function formatPreviewDate(
  date: string,
  options: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat("en", { ...options, timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
