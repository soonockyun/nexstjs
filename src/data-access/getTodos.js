import { prisma } from '@/lib/prisma';

export async function getTodos() {
  return prisma.todo.findMany({
    //최신데이터가 위에 오도록 정렬(반대는 ASC)
    orderBy: {
      createdAt: 'desc',
    },
  });
}