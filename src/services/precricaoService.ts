import * as bcrypt from "bcrypt";
import { config } from "../config";
import { prisma } from "../prisma/cliente";

export const prescicaoService = {
  criarPrescricao: async (
    prontuarioId: number,
    criadoPor: number,
    conteudo: any,
    expiraEm?: string
  ) => {
    const data = new Date();
    const validade = expiraEm ? new Date(expiraEm) : null;

    const salt = await bcrypt.genSalt(Number(config.BCRYPT_PRESCRIPTION_SALT));
    const assinatura = await bcrypt.hash(conteudo, salt);

    const profissional = await prisma.user.findUnique({
      where: { id: criadoPor },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }

    const prescricao = await prisma.prescription.create({
      data: {
        medicalRecordId: prontuarioId,
        issuedById: criadoPor,
        content: conteudo,
        digitalSignature: assinatura,
        expiresAt: validade,
        issuedAt: data,
        issuedByName: profissional.name,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: criadoPor,
        action: "ISSUE_PRESCRIPTION",
        resource: "Prescription",
        resourceId: String(prescricao.id),
        meta: {},
      },
    });

    return prescricao;
  },
  atualizarPrescricao: async (
    prescricaoId: number,
    conteudo: any,
    userId: number,
    expiraEm?: string
  ) => {
    const prescricao = await prisma.prescription.findUnique({
      where: { id: prescricaoId },
    });

    if (!prescricao) throw new Error("Prescrição não encontrada");
    const profissional = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }
    await prisma.auditLog.create({
      data: {
        userId: userId,
        action: "UPDATE_PRESCRIPTION",
        resource: "Prescription",
        resourceId: String(prescricao.id),
        meta: {},
      },
    });

    return await prisma.prescription.update({
      where: { id: prescricaoId },
      data: {
        content: conteudo,
        expiresAt: expiraEm ? new Date(expiraEm) : prescricao.expiresAt,
      },
    });
  },
  removerPrescricao: async (prescricaoId: number, userId: number) => {
    const prescricao = await prisma.prescription.findUnique({
      where: { id: prescricaoId },
    });
    if (!prescricao) {
      throw new Error("Prescrição não encontrada");
    }
    const profissional = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!profissional) {
      throw new Error("Profissional não encontrado");
    }
    await prisma.auditLog.create({
      data: {
        userId: userId,
        action: "DELETE_PRESCRIPTION",
        resource: "Prescription",
        resourceId: String(prescricao.id),
        meta: {},
      },
    });

    return await prisma.prescription.delete({
      where: { id: prescricaoId },
    });
  },
};
