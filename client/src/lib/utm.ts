/**
 * UTM Link Builder for BIG MANZ Customer Journey Tracking
 * Generates tracked URLs for all touchpoints to measure attribution.
 */

const BASE_URL = "https://bigmanz.vn";

type UTMSource = "app" | "facebook" | "manychat" | "email" | "zalo" | "seo";
type UTMMedium = "post_training" | "assessment_result" | "shop" | "share" | "push" | "organic";
type UTMCampaign = "f1_recommendation" | "c1_recommendation" | "combo" | "milestone" | "referral" | "general";

interface UTMParams {
  source: UTMSource;
  medium: UTMMedium;
  campaign: UTMCampaign;
  content?: string; // e.g., program_id, streak_count
  term?: string;
}

export function buildUTMLink(path: string, params: UTMParams): string {
  const url = new URL(path, BASE_URL);
  url.searchParams.set("utm_source", params.source);
  url.searchParams.set("utm_medium", params.medium);
  url.searchParams.set("utm_campaign", params.campaign);
  if (params.content) url.searchParams.set("utm_content", params.content);
  if (params.term) url.searchParams.set("utm_term", params.term);
  return url.toString();
}

/** Pre-built links for common touchpoints */
export const TRACKED_LINKS = {
  /** After training → F1 Gel recommendation */
  postTrainingF1: (programId: string) =>
    buildUTMLink("#f1", {
      source: "app",
      medium: "post_training",
      campaign: "f1_recommendation",
      content: programId,
    }),

  /** After training → C1 Spray recommendation */
  postTrainingC1: (programId: string) =>
    buildUTMLink("#c1", {
      source: "app",
      medium: "post_training",
      campaign: "c1_recommendation",
      content: programId,
    }),

  /** After training → Combo recommendation */
  postTrainingCombo: (streak: number) =>
    buildUTMLink("", {
      source: "app",
      medium: "post_training",
      campaign: "combo",
      content: `streak_${streak}`,
    }),

  /** Assessment result → product recommendation */
  assessmentF1: (score: number) =>
    buildUTMLink("#f1", {
      source: "app",
      medium: "assessment_result",
      campaign: "f1_recommendation",
      content: `score_${score}`,
    }),

  /** Assessment result → C1 recommendation */
  assessmentC1: (score: number) =>
    buildUTMLink("#c1", {
      source: "app",
      medium: "assessment_result",
      campaign: "c1_recommendation",
      content: `score_${score}`,
    }),

  /** Shop page → product links */
  shopF1: buildUTMLink("#f1", {
    source: "app",
    medium: "shop",
    campaign: "general",
  }),

  shopC1: buildUTMLink("#c1", {
    source: "app",
    medium: "shop",
    campaign: "general",
  }),

  shopCombo: buildUTMLink("", {
    source: "app",
    medium: "shop",
    campaign: "combo",
  }),

  /** Share achievement → referral link */
  shareReferral: (userId?: string) =>
    buildUTMLink("/app", {
      source: "app",
      medium: "share",
      campaign: "referral",
      content: userId || "anonymous",
    }),

  /** Milestone celebration → product link */
  milestoneCombo: (streak: number) =>
    buildUTMLink("", {
      source: "app",
      medium: "post_training",
      campaign: "milestone",
      content: `streak_${streak}`,
    }),
};
