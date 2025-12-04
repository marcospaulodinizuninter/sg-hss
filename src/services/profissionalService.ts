import { prisma } from "../prisma/cliente";

export const profissionalService = {
  getProfissionalById: async (id: number) => {
    const profissional = await prisma.profissional.findUnique({
      where: { id },
      include: { user: true },
    });
    return profissional;
  },
  listarProfissionais: async (skip = 0, take = 20) => {
    const profissionais = await prisma.profissional.findMany({
      skip,
      take,
      include: { user: true },
    });
    return profissionais;
  },
  atualizarProfissional: async (
    id: number,
    hospitalId?: number,
    especialidade?: string,
    crm?: string,
    isAdmin?: boolean
  ) => {
    const profissional = await prisma.profissional.findUnique({
      where: { id },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }
    if (!isAdmin) {
      profissional.id !== id &&
        (() => {
          throw new Error("Acesso negado");
        })();
    }

    const profissionalAtualizado = await prisma.profissional.update({
      where: { id },
      data: {
        unitId: hospitalId || profissional.unitId,
        specialty: especialidade || profissional.specialty,
        crm: crm || profissional.crm,
        updatedAt: new Date(),
      },
    });
    return profissionalAtualizado;
  },
  deletarProfissional: async (id: number, isAdmin?: boolean) => {
    const profissional = await prisma.profissional.findUnique({
      where: { id },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }
    if (!isAdmin) {
      profissional.id !== id &&
        (() => {
          throw new Error("Acesso negado");
        })();
    }
    const profissionalDeletado = await prisma.profissional.delete({
      where: { id },
    });
    return profissionalDeletado;
  },
};
