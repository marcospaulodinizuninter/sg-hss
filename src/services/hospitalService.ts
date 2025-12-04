import { prisma } from "../prisma/cliente";

export const hospitalService = {
  cadastrarHospital: async (
    nome: string,
    cidade?: string,
    endereco?: string
  ) => {
    const novoHospital = await prisma.hospitalUnit.create({
      data: {
        name: nome,
        city: cidade,
        address: endereco,
      },
    });

    return novoHospital;
  },
  listarHospital: async (skip = 0, take = 20) => {
    const hospitais = await prisma.hospitalUnit.findMany({
      skip,
      take,
    });
    return hospitais;
  },
  getHospitalById: async (id: number) => {
    const hospital = await prisma.hospitalUnit.findUnique({
      where: { id },
    });
    return hospital;
  },
  atualizarHospital: async (id: number, data: any) => {
    const hospital = await prisma.hospitalUnit.update({
      where: { id },
      data,
    });
    return hospital;
  },
  deletarHospital: async (id: number) => {
    return await prisma.hospitalUnit.delete({
      where: { id },
    });
  },
};
