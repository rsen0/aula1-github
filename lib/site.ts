const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const useDeploymentUrl =
  process.env.VERCEL_URL &&
  (!configuredUrl || /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(configuredUrl));

/**
 * Public company configuration.
 * Leave email and LinkedIn empty until the values are verified.
 * Do not add addresses, registration numbers, or people that have not been confirmed.
 */
export const site = {
  name: "OrionTrustLabs",
  location: "Switzerland",
  countryCode: "CH",
  description:
    "OrionTrustLabs is developing infrastructure for real-time blockchain security and protocol intelligence.",
  url: (useDeploymentUrl
    ? `https://${process.env.VERCEL_URL}`
    : configuredUrl || "http://localhost:3000"
  ).replace(/\/$/, ""),
  email: "",
  linkedin: "",
  copyrightYear: 2026,
} as const;

export const inquiryCategories = [
  "General Inquiry",
  "Technology Partnership",
  "Platform Inquiry",
  "Engineering Collaboration",
  "Business Development",
  "Careers",
] as const;

export const collaborationAreas = [
  "Smart contract engineering",
  "Blockchain infrastructure development",
  "Protocol integration",
  "Security intelligence",
  "Research and development",
  "Joint technical initiatives",
] as const;

export const interestAreas = [
  "Senior Blockchain Engineer",
  "Smart Contract Engineer",
  "Blockchain Infrastructure Engineer",
  "Backend Engineer",
  "Security Research Engineer",
  "DevOps and Infrastructure Engineer",
  "Technical Architect",
  "General engineering interest",
] as const;

export type InquiryCategory = (typeof inquiryCategories)[number];
export type CollaborationArea = (typeof collaborationAreas)[number];
export type InterestArea = (typeof interestAreas)[number];
