import { randomUUID } from "crypto";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { prisma } from "../prisma/cliente";

export const teleconsultaService = {
  listarTeleconsultas: async (userId: number) => {
    const paciente = await prisma.paciente.findUnique({
      where: { userId },
    });
    const profissional = await prisma.profissional.findUnique({
      where: { userId },
    });
    if (!profissional && !paciente) {
      throw new Error("Usuário não encontrado");
    }

    const consulta = await prisma.consulta.findMany({
      where: { patientId: paciente?.id || profissional?.id },
    });
    if (!consulta) {
      throw new Error("Consulta não encontrada");
    }
    const teleconsultas = await prisma.videoSession.findMany({
      where: { consultaId: { in: consulta.map((c) => c.id) } },
    });
    return teleconsultas;
  },
  criarTeleconsulta: async (consultaId?: number, metadata?: any) => {
    const roomId = randomUUID();
    const token = jwt.sign({ roomId, consultaId }, config.JWT_SECRET || "dev", {
      expiresIn: "1h",
    });

    const sessao = await prisma.videoSession.create({
      data: {
        roomId,
        consultaId,
        token,
        metadata,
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

    return sessao;
  },
  atualizarTeleconsulta: async (id: number, metadata: any) => {
    const sessao = await prisma.videoSession.update({
      where: { id },
      data: { metadata },
    });
    await prisma.auditLog.create({
      data: {
        action: "UPDATE_VIDEO_SESSION",
        resource: "VideoSession",
        resourceId: sessao.id.toString(),
        meta: { id },
      },
    });
    return sessao;
  },
};
