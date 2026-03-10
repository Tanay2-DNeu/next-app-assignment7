"use server";

import { revalidateTag } from "next/cache";

export async function revalidateTodos() {
  revalidateTag("todos", "max");
}

export async function revalidateTodoById(formData: FormData) {
  const todoId = formData.get("todoId");
  revalidateTag("todos", "max");
}