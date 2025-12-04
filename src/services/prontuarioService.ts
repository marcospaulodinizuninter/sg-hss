import { prisma } from "../prisma/cliente";

export const prontuarioServices = {
  criarProntuario: async (
    pacienteId: number,
    profissionalId: number,
    conteudo: any,
    consultaId?: number
  ) => {
    const paciente = await prisma.paciente.findUnique({
      where: { id: pacienteId },
    });
    if (!paciente) {
      throw new Error("Paciente não encontrado");
    }
    const profissional = await prisma.profissional.findUnique({
      where: { id: profissionalId },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }

    const prontuario = await prisma.medicalRecord.create({
      data: {
        patientId: pacienteId,
        professionalId: profissionalId,
        content: conteudo,
        consultaId,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: profissionalId,
        action: "CREATE_PRONTUARIO",
        resource: "MedicalRecord",
        resourceId: String(prontuario.id),
        meta: {},
      },
    });

    if (paciente) {
      await prisma.notification.create({
        data: {
          userId: paciente.userId,
          title: "Novo prontuário",
          body: "Seu prontuário foi atualizado",
          meta: { recordId: prontuario.id },
        },
      });
    }

    return prontuario;
  },
  atualizarProntuario: async (
    prontuarioId: number,
    profissionalId: number,
    role: string,
    conteudo: any
  ) => {
    const prontuario = await prisma.medicalRecord.findUnique({
      where: { id: prontuarioId },
    });
    if (!prontuario) {
      throw new Error("Prontuário não encontrado");
    }
    const profissional = await prisma.profissional.findUnique({
      where: { id: profissionalId },
    });

    if (!profissional && role !== "admin") {
      throw new Error("Profissional não encontrado");
    }

    if (prontuario.professionalId !== profissionalId && role !== "admin") {
      throw new Error("Acesso negado");
    }

    const updated = await prisma.medicalRecord.update({
      where: { id: prontuarioId },
      data: { content: conteudo },
    });

    await prisma.auditLog.create({
      data: {
        userId: profissionalId,
        action: "UPDATE_PRONTUARIO",
        resource: "MedicalRecord",
        resourceId: String(prontuario.id),
        meta: {},
      },
    });

    await prisma.notification.create({
      data: {
        userId: prontuario.patientId,
        title: "Atualização no prontuário",
        body: "Seu prontuário foi atualizado",
        meta: { recordId: prontuario.id },
      },
    });

    return updated;
  },

  removerProntuario: async (
    prontuarioId: number,
    profissionalId: number,
    role: string
  ) => {
    const prontuario = await prisma.medicalRecord.findUnique({
      where: { id: prontuarioId },
    });
    if (!prontuario) {
      throw new Error("Prontuário não encontrado");
    }
    const profissional = await prisma.profissional.findUnique({
      where: { id: profissionalId },
    });

    if (!profissional && role !== "admin") {
      throw new Error("Profissional não encontrado");
    }

    if (prontuario.professionalId !== profissionalId && role !== "admin") {
      throw new Error("Acesso negado");
    }

    const deleted = await prisma.medicalRecord.delete({
      where: { id: prontuarioId },
    });

    await prisma.auditLog.create({
      data: {
        userId: profissionalId,
        action: "DELETE_PRONTUARIO",
        resource: "MedicalRecord",
        resourceId: String(prontuario.id),
        meta: {},
      },
    });

    await prisma.notification.create({
      data: {
        userId: prontuario.patientId,
        title: "Prontuário removido",
        body: "Seu prontuário foi removido",
        meta: { recordId: prontuario.id },
      },
    });

    return deleted;
  },
};
