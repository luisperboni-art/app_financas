import type { Transaction } from "@/lib/transactions";
import { formatCurrency, formatDate } from "@/lib/format";

export function TransactionList({
  transactions,
  emptyMessage,
}: {
  transactions: Transaction[];
  emptyMessage: string;
}) {
  if (transactions.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
      {transactions.map((t) => (
        <li
          key={t.id}
          className="flex items-center justify-between gap-4 text-sm"
        >
          <div className="min-w-0">
            <p className="truncate font-medium">{t.description}</p>
            <p className="text-muted-foreground">
              {t.category} · {formatDate(t.date)}
            </p>
          </div>
          <span
            className={`shrink-0 font-medium ${
              t.type === "receita" ? "text-income" : "text-expense"
            }`}
          >
            {t.type === "receita" ? "+" : "-"}
            {formatCurrency(Number(t.amount))}
          </span>
        </li>
      ))}
    </ul>
  );
}
