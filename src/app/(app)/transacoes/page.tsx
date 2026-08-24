import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MonthPicker } from "@/components/month-picker";
import { getTransactions } from "@/lib/transactions";
import { TransactionDialog } from "./transaction-dialog";
import { TransactionsTable } from "./transactions-table";
import { FiltersBar } from "./filters-bar";
import { ExportCsvButton } from "./export-csv-button";

export default async function TransacoesPage({
  searchParams,
}: {
  searchParams: Promise<{
    month?: string;
    year?: string;
    category?: string;
    q?: string;
  }>;
}) {
  const { month, year, category, q } = await searchParams;
  const now = new Date();
  const m = Number(month) || now.getMonth() + 1;
  const y = Number(year) || now.getFullYear();

  const transactions = await getTransactions({
    month: m,
    year: y,
    category,
    q,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Transações
          </h1>
          <p className="text-muted-foreground">
            Gerencie suas receitas e despesas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <MonthPicker month={m} year={y} />
          <TransactionDialog
            trigger={
              <Button size="sm">
                <Plus className="size-4" />
                Nova transação
              </Button>
            }
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FiltersBar category={category ?? ""} q={q ?? ""} />
        <ExportCsvButton transactions={transactions} />
      </div>

      <TransactionsTable transactions={transactions} />
    </div>
  );
}
