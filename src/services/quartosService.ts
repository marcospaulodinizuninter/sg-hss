import { prisma } from "../prisma/cliente";

export const quartosService = {
  cadastrarQuarto: async (
    unidade: number,
    name: string,
    tipo?: string,
    capacidade?: number
  ) => {
    const novoQuarto = await prisma.room.create({
      data: {
        unitId: unidade,
        name,
        type: tipo,
        capacity: capacidade,
      },
    });

    return novoQuarto;
  },

  listarQuartos: async (skip: number, take: number) => {
    const quartos = await prisma.room.findMany({
      skip,
      take,
    });
    return quartos;
  },

  editarQuarto: async (id: number, data: any) => {
    const quarto = await prisma.room.update({
      where: { id },
      data,
    });
    return quarto;
  },

  deletarQuarto: async (id: number) => {
    const quarto = await prisma.room.delete({
      where: { id },
    });
    return quarto;
  },
};
