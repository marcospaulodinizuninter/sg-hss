import { prisma } from "../prisma/cliente";

export const notificacoesService = {
  listarNotificacoes: async (usuarioId: number) => {
    const notificacoes = await prisma.notification.findMany({
      where: { userId: usuarioId, read: false },
      orderBy: { createdAt: "desc" },
    });
    await prisma.notification.updateMany({
      where: { userId: usuarioId, read: false },
      data: { read: true },
    });
    return notificacoes;
  },
};
