// The "shape" of one video's content. Every one of the 30 videos
// must fill in all of these fields so the pages render from data.

export type RepostCaptions = {
  tiktok: string; // punchy, casual — TikTok / Reels / Shorts
  linkedin: string; // professional, lesson-led
  twitter: string; // short, hook-first thread starter
};

export type PlatformHashtags = {
  youtube: string[];
  tiktok: string[];
  linkedin: string[];
  twitter: string[];
};

export type Video = {
  number: number; // 1–30
  week: string; // e.g. "Week 1 — CardSnap"
  workingTitle: string; // the title from the 30-day plan
  titleOptions: string[]; // 3–5 alternate YouTube titles
  hook: string; // first 5–10 seconds, word-for-word
  script: string; // full ~15-min one-take script, [SHOW ...] placeholders
  thumbnailText: string; // 2–4 word punch
  thumbnailDirection: string; // what's in frame, colors, expression
  youtubeDescription: string; // 2–3 paragraphs + links + hashtags
  reposts: RepostCaptions; // per-platform repost captions
  hashtags: PlatformHashtags; // tuned set per platform
  viralAngle: string; // one sentence: why this could pop
  seoKeywords: string[]; // 3–6 search terms to target
};
