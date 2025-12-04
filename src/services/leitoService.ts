import { prisma } from "../prisma/cliente";

export const leitoService = {
  criarLeito: async (
    nome: string,
    quartoId: number,
    hospitalId: number,
    status = "disponivel",
    type = "leito"
  ) => {
    const novoLeito = await prisma.bed.create({
      data: {
        name: nome,
        roomId: quartoId,
        unitId: hospitalId,
        status,
        type,
      },
    });
    return novoLeito;
  },

  alterarStatusLeito: async (
    leitoId: number,
    status: string,
    pacienteId?: number,
  ) => {
    const leito = await prisma.bed.update({
      where: { id: leitoId },
      data: {
        status,
      },
    });
    if (status === "ocupado") {
      await prisma.patientHistory.create({
        data: {
          patientId: pacienteId!,
          bedId: leitoId,
        },
      });
    }
    return leito;
  },
  listarLeitosPeloQuarto: async (quartoId: number) => {
    const leitos = await prisma.bed.findMany({
      where: { roomId: quartoId },
    });
    return leitos;
  },

  alterarLeito: async (id: number, data: any) => {
    const leito = await prisma.bed.update({
      where: { id },
      data,
    });
    return leito;
  },

  removerLeito: async (id: number) => {
    const leito = await prisma.bed.delete({
      where: { id },
    });
    return leito;
  },
};
