import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/categories";

export type TransactionType = "receita" | "despesa";

export type Transaction = {
  id: string;
  user_id: string;
  description: string;
  amount: number;
  date: string;
  type: TransactionType;
  category: Category;
  created_at: string;
};

export type TransactionFilters = {
  month: number;
  year: number;
  category?: string;
  q?: string;
};

function monthRange(month: number, year: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const start = `${year}-${pad(month)}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const end = `${year}-${pad(month)}-${pad(lastDay)}`;
  return { start, end };
}

export async function getTransactions(
  filters: TransactionFilters
): Promise<Transaction[]> {
  const supabase = await createClient();
  const { start, end } = monthRange(filters.month, filters.year);

  let query = supabase
    .from("transactions")
    .select("*")
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  if (filters.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }

  if (filters.q) {
    query = query.ilike("description", `%${filters.q}%`);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export type DashboardSummary = {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
  despesasByCategory: { category: string; total: number }[];
  receitasByCategory: { category: string; total: number }[];
};

function groupByCategory(transactions: Transaction[]) {
  const byCategory = new Map<string, number>();
  for (const t of transactions) {
    byCategory.set(
      t.category,
      (byCategory.get(t.category) ?? 0) + Number(t.amount)
    );
  }
  return Array.from(byCategory.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

export function summarize(transactions: Transaction[]): DashboardSummary {
  let totalReceitas = 0;
  let totalDespesas = 0;

  for (const t of transactions) {
    if (t.type === "receita") {
      totalReceitas += Number(t.amount);
    } else {
      totalDespesas += Number(t.amount);
    }
  }

  return {
    totalReceitas,
    totalDespesas,
    saldo: totalReceitas - totalDespesas,
    despesasByCategory: groupByCategory(
      transactions.filter((t) => t.type === "despesa")
    ),
    receitasByCategory: groupByCategory(
      transactions.filter((t) => t.type === "receita")
    ),
  };
}
