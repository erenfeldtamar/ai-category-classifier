export const CATEGORIES = ["Invoice", "Receipt", "Contract", "Resume", "Other"] as const;

export type Category = (typeof CATEGORIES)[number];
