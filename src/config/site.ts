// Site configuration: edit this file to make the theme yours.
export const SITE_CONFIG = {
  title: 'Lynn M. Swayze',
  description: 'Messaging Strategist + Political Theorist',
  author: 'Lynn M. Swayze',
  url: 'https://lynnswayze.github.io',
  /**
   * IANA time zone for post dates, e.g. 'America/New_York' or 'Asia/Taipei'. Leave undefined to use
   * the build machine's time zone. Set it if your local and deploy machines differ, so dates do not
   * shift by a day.
   */
  timeZone: undefined as string | undefined,
} as const;

// Default images (files in public/)
export const IMAGES = {
  /** Fallback social card for pages without a cover image. */
  defaultBlog: '/og-default.png',
  defaultAvatar: '/swayze.jpg',
} as const;

// Legacy exports for backward compatibility
export const SITE_TITLE = SITE_CONFIG.title;
export const SITE_DESCRIPTION = SITE_CONFIG.description;
export const DEFAULT_BLOG_IMAGE = IMAGES.defaultBlog;
export const DEFAULT_AVATAR = IMAGES.defaultAvatar;

// Author block. Leave a link empty ('') to hide it.
export const AUTHOR = {
  name: 'Lynn M. Swayze',
  role: 'Strategist · USA',
  bio: 'Growth Strategist for Ethical Brands & Political Theorist.',
  avatar: IMAGES.defaultAvatar,
  links: {
    github: 'https://lynnswayze.github.com',
    x: '',
    email: 'mailto:lynn@lynnswayze.com',
    rss: '/rss.xml',
    youtube: 'https://youtube.com/@lynnswayze'
  },
} as const;

// Site footer.
export const FOOTER: {
  /** Name after the ©. */
  owner: string;
  /** First year of the site, shown as "2021–2026". Leave undefined to show only the current year. */
  startYear?: number;
  /** License for your posts, shown on the right. Set to null to hide it. */
  license: { name: string; url: string } | null;
  /** Show "Built with Astro & Chapter". */
  showCredit: boolean;
} = {
  owner: SITE_CONFIG.author,
  startYear: 2026,
  license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  showCredit: false,
};

/**
 * Archive overview: posts grouped into themes for the yearly chart. Each theme matches one of
 * the five post categories, so every post lands in exactly the theme named after its category
 * (posts outside these categories would be counted under "Other"; the tags test forbids them).
 * Order is also the chart's colour slot order (keep it; it is part of the colour-blind safety).
 */
export const ARCHIVE_THEMES: readonly { name: string; tags?: readonly string[]; categories?: readonly string[] }[] = [
  { name: 'Guides', categories: ['Guides'] },
  { name: 'Essays', categories: ['Essays'] },
  { name: 'Notes', categories: ['Notes'] },
  { name: 'Reviews', categories: ['Reviews'] },
  { name: 'Quotes', categories: ['Quotes'] },

];

/** Tags treated as article series, in priority order. */
export const SITE_SERIES: readonly string[] = ['Getting-Started'];

/** Every tag a post may use. Add a tag here before using it in a post; a test enforces this. */
export const ALLOWED_TAGS = {
  ideas: ['Capitalism','Socialism','Marxism','Neoliberalism','Market Fundamentalism','Postliberalism','Liberalism','Propaganda'],
  topic: ['Marketing','Ethical Growth','Political Theory', 'Philosophy','Public Policy','Note-taking','Analog','Indie-web','Typewriters','Graduate School','Language Learning'],
  type: ['note', 'review', 'now', 'quote', 'review', 'photo', 'commentary', 'essay', 'link'],
} as const;
