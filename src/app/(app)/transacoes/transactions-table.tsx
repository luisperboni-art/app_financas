"use client";

import { Pencil, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Transaction } from "@/lib/transactions";
import { TransactionDialog } from "./transaction-dialog";
import { DeleteTransactionButton } from "./delete-transaction-button";

export function TransactionsTable({
  transactions,
}: {
  transactions: Transaction[];
}) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-16 text-center">
        <p className="text-sm text-muted-foreground">
          Nenhuma transação encontrada para os filtros selecionados.
        </p>
        <TransactionDialog
          trigger={
            <Button size="sm">
              <Plus className="size-4" />
              Nova transação
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Descrição</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Data</TableHead>
            <TableHead className="text-right">Valor</TableHead>
            <TableHead className="w-[96px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t) => (
            <TableRow key={t.id}>
              <TableCell className="font-medium">{t.description}</TableCell>
              <TableCell>
                <Badge variant="secondary">{t.category}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(t.date)}
              </TableCell>
              <TableCell
                className={`text-right font-medium ${
                  t.type === "receita" ? "text-income" : "text-expense"
                }`}
              >
                {t.type === "receita" ? "+" : "-"}
                {formatCurrency(Number(t.amount))}
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1">
                  <TransactionDialog
                    transaction={t}
                    trigger={
                      <Button variant="ghost" size="icon">
                        <Pencil className="size-4" />
                      </Button>
                    }
                  />
                  <DeleteTransactionButton id={t.id} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
