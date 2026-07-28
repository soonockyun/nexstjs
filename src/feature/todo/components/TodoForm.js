"use client";
//화면 업데이트를 나중에 처리하도록 하는 훅
//입력창을 즉시 업데이트하고 결과를 나중에 업데이트하귀 위해 사용
import { useTransition } from "react";
import { createTodoAction } from "../actions/createTodo.action";

export default function TodoForm() {
  const [isPending, startTransition] = useTransition();

  return (
    <form action={(formData) =>
      startTransition(async() => {
        await createTodoAction(formData);
    })
    }
    className="mb-6 flex gap-3"
  >
    {/*할일 입력 */}
    <input
      type="text"
      name="title"
      placeholder="할일입력"
      className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      disabled={isPending}
      />
      <button 
      type="submit" 
      className="rounded-lg bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 
      disabled:bg-gray-400"
      >
        {isPending ? "추가중..." : "추가"}
      </button>
  </form>
}