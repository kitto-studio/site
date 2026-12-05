/**
 * @file Site constants, the single source of truth for both compositions: identity, contact, and
 * the head and SPA options `src/app.ts` (Node) and `src/spa.tsx` (browser) share. Reached by the
 * browser bundle, so free of node globals.
 */
import { islands } from "./islands";

/** Site identity, reached by the browser bundle, so free of node globals. */
export const SITE = {
  /** Display name, also the head title template suffix. */
  name: "Kitto Studio",
  /** Canonical origin. */
  url: "https://kitto.studio",
  /** Default author. */
  author: "Kitto Studio",
  /** Meta description fallback (per-locale descriptions come from i18n). */
  description: "Kitto Studio is a small family studio. We make puzzle games for phones."
} as const;

/** Contact addresses shown on the site. */
export const EMAILS = {
  /** Support and general questions. */
  support: "support@kitto.studio",
  /** Older address for data deletion requests. The pages name `support` since 2026-12-05. */
  delete: "delete@kitto.studio"
} as const;

/** «Last updated» date of the legal pages, set at release (ISO date). */
export const LEGAL_UPDATED = "2026-12-06";

/**
 * Head defaults of every page, the same in the build and in the browser: the title template, the
 * English home card as the fallback OG image, and the large Twitter card.
 */
export const HEAD = {
  /** `<title>` pattern; `%s` is the page title. */
  titleTemplate: `%s — ${SITE.name}`,
  /** OG image of a page that names none. */
  defaultOgImage: "/og/en/home.png",
  /** Twitter card type. */
  twitterCard: "summary_large_image"
} as const;

/**
 * SPA options, the same in the build and in the browser: the island registry, an instant swap of
 * the `[data-page]` element only, and the progress bar while the next page loads. A crossfade froze
 * the page for its length after every tap on a phone.
 */
export const SPA = {
  /** Every island of the site. */
  islands,
  /** No view transition: the new page is there at once. */
  viewTransitions: "none",
  /** The progress bar shows a tap was taken while the next page loads. */
  progressBar: true,
  /** Pages are loaded before the tap: on touch or hover, and for links that come into view. */
  prefetch: "visible",
  /** The element a navigation swaps. */
  swapSelector: "[data-page]"
} as const;
