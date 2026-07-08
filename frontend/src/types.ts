export const CATEGORIES = ["Invoice", "Receipt", "Contract", "Resume", "Other"] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Classification {
  id: number;
  text: string;
  category: Category;
  confidence: number;
  createdAt: string;
}
