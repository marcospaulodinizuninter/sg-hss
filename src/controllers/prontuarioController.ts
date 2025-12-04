import { Request, Response } from "express";
import { prontuarioServices } from "../services/prontuarioService";

export const prontuarioController = {
  criarProntuario: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { pacienteId, profissionalId, conteudo, consultaId } = req.body;
      const prontuario = await prontuarioServices.criarProntuario(
        pacienteId,
        profissionalId,
        conteudo,
        consultaId
      );
      res.status(201).json(prontuario);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  atualizarProntuario: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { prontuarioId, conteudo } = req.body;
      const prontuario = await prontuarioServices.atualizarProntuario(
        prontuarioId,
        user?.sub,
        user?.role,
        conteudo
      );
      res.status(200).json(prontuario);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  removerProntuario: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { prontuarioId } = req.params;
      const prontuario = await prontuarioServices.removerProntuario(
        Number(prontuarioId),
        user?.sub,
        user?.role
      );
      res.status(200).json(prontuario);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
