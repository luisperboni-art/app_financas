"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES } from "@/lib/categories";

export type ActionState = { error?: string; success?: boolean } | undefined;

const TransactionSchema = z.object({
  description: z.string().trim().min(1, "Informe uma descrição.").max(200),
  amount: z.coerce
    .number({ error: "Informe um valor válido." })
    .positive("O valor deve ser maior que zero."),
  date: z.string().min(1, "Informe uma data."),
  type: z.enum(["receita", "despesa"], { error: "Selecione o tipo." }),
  category: z.enum([...CATEGORIES], { error: "Selecione uma categoria." }),
});

function parseForm(formData: FormData) {
  return TransactionSchema.safeParse({
    description: formData.get("description"),
    amount: formData.get("amount"),
    date: formData.get("date"),
    type: formData.get("type"),
    category: formData.get("category"),
  });
}

function revalidate() {
  revalidatePath("/dashboard");
  revalidatePath("/transacoes");
}

export async function createTransaction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Faça login novamente." };

  const { error } = await supabase
    .from("transactions")
    .insert({ ...parsed.data, user_id: user.id });

  if (error) return { error: "Não foi possível salvar a transação." };

  revalidate();
  return { success: true };
}

export async function updateTransaction(
  id: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("transactions")
    .update(parsed.data)
    .eq("id", id);

  if (error) return { error: "Não foi possível atualizar a transação." };

  revalidate();
  return { success: true };
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) throw new Error("Não foi possível excluir a transação.");
  revalidate();
}
