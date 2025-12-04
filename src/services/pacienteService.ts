import { prisma } from "../prisma/cliente";

export const pacienteServices = {
  atualizarPaciente: async (id: number, data: any) => {
    const paciente = await prisma.paciente.update({
      where: { id },
      data,
    });
    return paciente;
  },

  getPacienteById: async (id: number) => {
    const paciente = await prisma.paciente.findUnique({
      where: { id },
      include: { user: true },
    });
    return paciente;
  },

  listarPacientes: async (skip = 0, take = 20) => {
    const pacientes = await prisma.paciente.findMany({
      skip,
      take,
      include: { user: true },
    });
    return pacientes;
  },
  deletarPaciente: async (id: number) => {
    const paciente = await prisma.paciente.delete({
      where: { id },
    });
    return paciente;
  },
  iniciarVideochamada: async (
    roomId: string,
    token: string,
    userId: number
  ) => {
    const sessao = await prisma.videoSession.findUnique({
      where: { roomId },
    });
    if (!sessao) {
      throw new Error("Sessão não encontrada");
    }
    if (!sessao.consultaId) {
      throw new Error("Sessão não está associada a uma consulta");
    }
    const consulta = await prisma.consulta.findUnique({
      where: { id: sessao?.consultaId },
    });
    if (!consulta) {
      throw new Error("Consulta não encontrada");
    }
    if (consulta.patientId !== Number(userId)) {
      throw new Error("Acesso negado");
    }
    if (sessao.endedAt) {
      throw new Error("Sessão já finalizada");
    }
    if (sessao.token !== token) {
      throw new Error("Token inválido");
    }
    const statusAtualizado = await prisma.videoSession.update({
      where: { roomId },
      data: { startedAt: new Date() },
    });
    return statusAtualizado;
  },
  finalizarVideochamada: async (
    roomId: string,
    token: string,
    userId: number
  ) => {
    const sessao = await prisma.videoSession.findUnique({
      where: { roomId },
    });

    if (!sessao) {
      throw new Error("Sessão não encontrada");
    }
    if (!sessao.consultaId) {
      throw new Error("Sessão não está associada a uma consulta");
    }
    const consulta = await prisma.consulta.findUnique({
      where: { id: sessao?.consultaId },
    });
    if (!consulta) {
      throw new Error("Consulta não encontrada");
    }
    if (consulta.patientId !== Number(userId)) {
      throw new Error("Acesso negado");
    }
    if (sessao.endedAt) {
      throw new Error("Sessão já finalizada");
    }
    if (sessao.token !== token) {
      throw new Error("Token inválido");
    }
    const statusAtualizado = await prisma.videoSession.update({
      where: { roomId },
      data: { endedAt: new Date() },
    });
    return statusAtualizado;
  },
};
