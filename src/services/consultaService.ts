import { prisma } from "../prisma/cliente";
import { randomUUID } from "crypto";
import jwt from "jsonwebtoken";
import { config } from "../config";

export const consultaServices = {
  listarConsultas: async (pacienteId: number) => {
    const consultas = await prisma.consulta.findMany({
      where: { patientId: pacienteId },
    });
    return consultas;
  },
  listarConsultasProfissional: async (profissionalId: number) => {
    const consultas = await prisma.consulta.findMany({
      where: { professionalId: profissionalId },
    });
    return consultas;
  },
  agendarConsulta: async (
    pacienteId: number,
    profissionalId: number,
    agendadoPara: string,
    unitId?: number,
    notas?: string,
    vc?: boolean
  ) => {
    const when = new Date(agendadoPara);

    const [paciente, profissional] = await Promise.all([
      prisma.paciente.findUnique({ where: { id: pacienteId } }),
      prisma.profissional.findUnique({ where: { id: profissionalId } }),
    ]);
    if (!paciente) {
      throw new Error("Paciente não encontrado");
    }
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }
    const conflict = await prisma.consulta.findFirst({
      where: {
        scheduledAt: when,
        OR: [{ patientId: pacienteId }, { professionalId: profissionalId }],
        AND: { status: { in: ["agendada"] } },
      },
    });
    if (conflict) throw new Error("Conflito de agenda");

    const available = await prisma.availability.findFirst({
      where: {
        professionalId: profissionalId,
        startAt: { lte: when },
        endAt: { gte: when },
      },
    });

    if (!available) throw new Error("Profissional não disponível");

    const consulta = await prisma.consulta.create({
      data: {
        patientId: pacienteId,
        professionalId: profissionalId,
        scheduledAt: when,
        unitId,
        notes: notas,
      },
    });

    const consultaId = consulta.id;

    if (vc) {
      const roomId = randomUUID();
      const token = jwt.sign(
        { roomId, consultaId },
        config.JWT_SECRET || "dev",
        {
          expiresIn: "1h",
        }
      );
      const sessao = await prisma.videoSession.create({
        data: {
          roomId,
          consultaId,
          token,
        },
      });

      await prisma.auditLog.create({
        data: {
          action: "CREATE_VIDEO_SESSION",
          resource: "VideoSession",
          resourceId: sessao.id.toString(),
          meta: { consultaId },
        },
      });
    }

    await prisma.notification.createMany({
      data: [
        {
          userId: paciente.userId,
          title: "Consulta agendada",
          body: `Consulta com ${profissional.userId} em ${when.toISOString()}`,
          meta: {},
        },
        {
          userId: profissional.userId,
          title: "Nova consulta",
          body: `Consulta com paciente ${
            paciente.userId
          } em ${when.toISOString()}`,
          meta: {},
        },
      ],
    });

    await prisma.auditLog.create({
      data: {
        userId: null,
        action: "CREATE_CONSULTA",
        resource: "Consulta",
        resourceId: consulta.id.toString(),
        meta: {
          pacienteId: pacienteId,
          profissionalId: profissionalId,
          scheduledAt: when.toISOString(),
        },
      },
    });

    return consulta;
  },

  atualizarConsulta: async (id: number, data: any, userId: number) => {
    const consulta = await prisma.consulta.update({
      where: { id },
      data,
    });
    await prisma.auditLog.create({
      data: {
        userId: userId,
        action: "UPDATE_CONSULTA",
        resource: "Consulta",
        resourceId: String(consulta.id),
        meta: {},
      },
    });

    return consulta;
  },

  cancelarConsulta: async (
    consultaId: number,
    canceladoPor: number,
    motivo?: string
  ) => {
    const consulta = await prisma.consulta.findUnique({
      where: { id: consultaId },
      include: {
        patient: { include: { user: true } },
        professional: { include: { user: true } },
      },
    });

    if (!consulta) {
      throw new Error("Consulta não encontrada");
    }

    const user = await prisma.user.findUnique({
      where: { id: canceladoPor },
    });

    const isPatient = user?.id === consulta.patient.userId;
    const isProfessional = user?.id === consulta.professional.userId;
    const isAdmin = user?.role === "admin";

    if (!isPatient && !isProfessional && !isAdmin) {
      throw new Error("Acesso negado");
    }

    if (consulta.status === "Cancelada")
      throw new Error("Consulta já cancelada");

    const updated = await prisma.consulta.update({
      where: { id: consultaId },
      data: {
        status: "Cancelada",
        updatedAt: new Date(),
      },
    });

    await prisma.notification.createMany({
      data: [
        {
          userId: consulta.patient.userId,
          title: "Consulta cancelada",
          body: `Sua consulta em ${consulta.scheduledAt.toISOString()} foi cancelada. Motivo: ${
            motivo || "não informado"
          }`,
        },
        {
          userId: consulta.professional.userId,
          title: "Consulta cancelada",
          body: `Consulta de ${
            consulta.patient.userId
          } em ${consulta.scheduledAt.toISOString()} foi cancelada.`,
        },
      ],
    });

    await prisma.auditLog.create({
      data: {
        userId: canceladoPor || null,
        action: "CANCEL_CONSULTA",
        resource: "Consulta",
        resourceId: String(consultaId),
        meta: { motivo },
      },
    });

    return updated;
  },
};
