export const CATEGORIES = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Lazer",
  "Saúde",
  "Educação",
  "Salário",
  "Freelance",
  "Outros",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<Category, string> = {
  Alimentação: "#3b82f6",
  Transporte: "#f59e0b",
  Moradia: "#a855f7",
  Lazer: "#f43f5e",
  Saúde: "#14b8a6",
  Educação: "#6366f1",
  Salário: "#22c55e",
  Freelance: "#84cc16",
  Outros: "#94a3b8",
};
