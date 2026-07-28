"use server";
import { createTodo } from "@/data-access/createTodo";
import { revalidatePath } from "next/cache";

export async function createTodoAction(formData) {
  const title = formData.get('title')?.trim();
//유효성 검사(title이 비어있으면 에러 발생)
  if (!title) {
    throw new Error('할일을 입력해 주세요')
  }
  const todo = await createTodo(title);
  revalidatePath('/');
  return todo;
}