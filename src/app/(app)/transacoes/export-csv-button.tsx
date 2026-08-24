"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { Transaction } from "@/lib/transactions";

function escapeCsv(value: string) {
  if (/[",\n;]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function ExportCsvButton({
  transactions,
}: {
  transactions: Transaction[];
}) {
  function handleExport() {
    const header = ["Descrição", "Categoria", "Data", "Tipo", "Valor"];
    const rows = transactions.map((t) => [
      escapeCsv(t.description),
      escapeCsv(t.category),
      formatDate(t.date),
      t.type === "receita" ? "Receita" : "Despesa",
      Number(t.amount).toFixed(2).replace(".", ","),
    ]);

    const csv = [header, ...rows].map((row) => row.join(";")).join("\n");
    const blob = new Blob(["﻿" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `transacoes-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <Button
      variant="outline"
      onClick={handleExport}
      disabled={transactions.length === 0}
    >
      <Download className="size-4" />
      Exportar CSV
    </Button>
  );
}
