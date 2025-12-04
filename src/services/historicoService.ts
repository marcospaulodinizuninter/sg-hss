import { prisma } from "../prisma/cliente";

export const historicoService = {
  buscarHistoricoPorPaciente: async (userId: number) => {
    const pacienteId = await prisma.paciente.findUnique({
      where: { userId },
    });
    if (!pacienteId) {
      throw new Error("Paciente não encontrado");
    }
    const historicoMedico = await prisma.medicalRecord.findMany({
      where: { patientId: pacienteId.id },
    });
    const historicoPrescricoes = await prisma.prescription.findMany({
      where: { medicalRecordId: { in: historicoMedico.map((h) => h.id) } },
      include: { medicalRecord: true },
    });
    const historicoConsultas = await prisma.consulta.findMany({
      where: { patientId: pacienteId.id },
    });
    const historicoLeitos = await prisma.patientHistory.findMany({
      where: { patientId: pacienteId.id },
      include: { bed: true },
    });

    const historicoCompleto = {
      medicalRecords: historicoMedico,
      prescriptions: historicoPrescricoes,
      consultas: historicoConsultas,
      bedHistory: historicoLeitos,
    };
    return historicoCompleto;
  },
  buscarHistoricoDoPaciente: async (pacienteId: number) => {
    const historicoMedico = await prisma.medicalRecord.findMany({
      where: { patientId: pacienteId },
    });
    const historicoPrescricoes = await prisma.prescription.findMany({
      where: { medicalRecordId: { in: historicoMedico.map((h) => h.id) } },
      include: { medicalRecord: true },
    });
    const historicoConsultas = await prisma.consulta.findMany({
      where: { patientId: pacienteId },
    });
    const historicoLeitos = await prisma.patientHistory.findMany({
      where: { patientId: pacienteId },
      include: { bed: true },
    });

    const historicoCompleto = {
      medicalRecords: historicoMedico,
      prescriptions: historicoPrescricoes,
      consultas: historicoConsultas,
      bedHistory: historicoLeitos,
    };
    return historicoCompleto;
  },
};
