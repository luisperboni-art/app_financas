import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { getTransactions, summarize } from "@/lib/transactions";
import { formatCurrency, MONTH_NAMES } from "@/lib/format";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MonthPicker } from "@/components/month-picker";
import { CategoryPieChart } from "./category-pie-chart";
import { TransactionList } from "./transaction-list";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; year?: string }>;
}) {
  const { month, year } = await searchParams;
  const now = new Date();
  const m = Number(month) || now.getMonth() + 1;
  const y = Number(year) || now.getFullYear();

  const transactions = await getTransactions({ month: m, year: y });
  const summary = summarize(transactions);
  const recent = transactions.slice(0, 5);
  const despesas = transactions.filter((t) => t.type === "despesa");
  const receitas = transactions.filter((t) => t.type === "receita");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            {MONTH_NAMES[m - 1]} de {y}
          </p>
        </div>
        <MonthPicker month={m} year={y} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Receitas
            </CardTitle>
            <ArrowUpRight className="size-4 text-income" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-income">
              {formatCurrency(summary.totalReceitas)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Despesas
            </CardTitle>
            <ArrowDownRight className="size-4 text-expense" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-expense">
              {formatCurrency(summary.totalDespesas)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Saldo
            </CardTitle>
            <Wallet className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                summary.saldo >= 0 ? "text-income" : "text-expense"
              }`}
            >
              {formatCurrency(summary.saldo)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Despesas por categoria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CategoryPieChart
              data={summary.despesasByCategory}
              emptyMessage="Nenhuma despesa registrada neste mês."
            />
            <Separator />
            <TransactionList
              transactions={despesas}
              emptyMessage="Nenhuma despesa registrada neste mês."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Receitas por categoria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CategoryPieChart
              data={summary.receitasByCategory}
              emptyMessage="Nenhuma receita registrada neste mês."
            />
            <Separator />
            <TransactionList
              transactions={receitas}
              emptyMessage="Nenhuma receita registrada neste mês."
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Últimas transações</CardTitle>
          <Button variant="link" asChild className="px-0">
            <Link href="/transacoes">Ver todas</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <TransactionList
            transactions={recent}
            emptyMessage="Nenhuma transação neste mês."
          />
        </CardContent>
      </Card>
    </div>
  );
}
