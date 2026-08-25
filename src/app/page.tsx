import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Filter,
  ListChecks,
  Shield,
  Smartphone,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { createClient } from "@/lib/supabase/server";

const FEATURES = [
  {
    icon: Wallet,
    title: "Dashboard consolidado",
    description:
      "Veja receitas, despesas e saldo do mês em cards claros e objetivos.",
  },
  {
    icon: BarChart3,
    title: "Gráficos por categoria",
    description:
      "Entenda para onde vai o seu dinheiro com um gráfico de pizza por categoria.",
  },
  {
    icon: ListChecks,
    title: "Transações organizadas",
    description:
      "Cadastre, edite e exclua receitas e despesas com categorias predefinidas.",
  },
  {
    icon: Filter,
    title: "Filtros e busca",
    description:
      "Filtre por mês, ano e categoria, ou busque por descrição em segundos.",
  },
  {
    icon: Shield,
    title: "Seus dados, só seus",
    description:
      "Autenticação segura e isolamento de dados por usuário (Row Level Security).",
  },
  {
    icon: Smartphone,
    title: "Responsivo",
    description: "Use no computador ou no celular com a mesma experiência.",
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Wallet className="size-5 text-primary" />
            Finanças
          </Link>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            {user ? (
              <Button asChild size="sm">
                <Link href="/dashboard">Ir para o Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/login">Entrar</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/cadastro">Criar conta</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Controle suas finanças pessoais de forma simples e visual
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Chega de planilhas soltas e extratos dispersos. Registre suas
            receitas e despesas e veja tudo em um único lugar.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/cadastro">
                Começar agora
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Já tenho conta</Link>
            </Button>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <Card key={title}>
                <CardContent className="pt-6">
                  <Icon className="size-6 text-primary" />
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          Finanças — projeto de estudo, construído com Next.js e Supabase.
        </div>
      </footer>
    </div>
  );
}
