import { prisma } from "../prisma/cliente";

export const disponibilidadeService = {
  criarDisponibilidade: async (
    profissinalId: number,
    startAt: string,
    endAt: string,
    recurringRule?: string
  ) => {
    const start = new Date(startAt);
    const end = new Date(endAt);
    if (end <= start)
      throw new Error(
        "O horário de término deve ser maior que o horário de início"
      );
    return prisma.availability.create({
      data: {
        professionalId: profissinalId,
        startAt: start,
        endAt: end,
      },
    });
  },

  alterarDisponibilidade: async (
    disponibilidadeId: number,
    startAt?: string,
    endAt?: string,
    recurringRule?: string
  ) => {
    const disponibilidade = await prisma.availability.findUnique({
      where: { id: disponibilidadeId },
    });
    if (!disponibilidade) {
      throw new Error("Disponibilidade não encontrada");
    }
    if (startAt) {
      const start = new Date(startAt || disponibilidade.startAt);
      const end = new Date(endAt || disponibilidade.endAt);

      if (end && end <= start)
        throw new Error(
          "O horário de término deve ser maior que o horário de início"
        );

      return await prisma.availability.update({
        where: { id: disponibilidadeId },
        data: {
          startAt: start,
          endAt: end,
          recurringRule: recurringRule || undefined,
        },
      });
    }
  },
};
