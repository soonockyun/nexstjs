"use server";

import { getTodos } from "@/data-access/getTodos";

export async function getTodoAction() {
  return getTodos();
}