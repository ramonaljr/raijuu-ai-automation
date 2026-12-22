// The explainer films and recorded walkthroughs from ramonvallejera.com, where
// the same 11 builds are case studies. The films are about 10 MB each, so they
// stream from that site instead of living in this repo. Posters are local.

const FILM_ORIGIN = 'https://ramonvallejera.com/films';

/** Every film's length in seconds. */
const FILM_SECONDS: Record<string, number> = {
  'ai-appointment-setter': 213,
  'ai-customer-support-agent': 218,
  'ai-invoice-processing-approval': 166,
  'ai-prospecting-apollo': 188,
  'ai-unpaid-invoice-reminders': 195,
  'airtable-crm-lead-engagement': 213,
  'gmail-attachment-filing': 171,
  'hotel-employee-onboarding': 181,
  'hr-evaluation-assistant': 208,
  'order-stock-check': 173,
  'solar-lead-scoring-follow-up': 168,
};

/** Recorded walkthroughs, by YouTube id. */
const WALKTHROUGHS: Record<string, string> = {
  'ai-customer-support-agent': 'yzvkpWIUyyI',
};

export type BuildMedia = {
  film: { src: string; poster: string; seconds: number };
  walkthrough?: { embedUrl: string };
};

export function getBuildMedia(slug: string): BuildMedia | undefined {
  const seconds = FILM_SECONDS[slug];
  if (!seconds) return undefined;

  const id = WALKTHROUGHS[slug];
  return {
    film: { src: `${FILM_ORIGIN}/${slug}.mp4`, poster: `/media/films/${slug}.jpg`, seconds },
    walkthrough: id ? { embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1` } : undefined,
  };
}

/** 166 becomes "2:46". */
export const clockTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
