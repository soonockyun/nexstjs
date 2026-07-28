//prisma연결함수
import { prisma } from '@/lib/prisma';

export async function createTodo(title) {
  return prisma.todo.create({
    data: {
      title,
    },
  });
} 