import { Request, Response } from "express";
import { prescicaoService } from "../services/precricaoService";

export const prescicaoController = {
  criarPrescricao: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { prontuarioId, conteudo, expiraEm } = req.body;
      const prescricao = await prescicaoService.criarPrescricao(
        prontuarioId,
        user?.sub,
        conteudo,
        expiraEm
      );
      res.status(201).json(prescricao);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  atualizarPrescricao: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { prescricaoId, conteudo, expiraEm } = req.body;
      const prescricao = await prescicaoService.atualizarPrescricao(
        prescricaoId,
        conteudo,
        user?.sub,
        expiraEm
      );
      res.status(200).json(prescricao);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  removerPrescricao: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { prescricaoId } = req.params;
      const prescricao = await prescicaoService.removerPrescricao(
        Number(prescricaoId),
        user?.sub
      );
      res.status(200).json(prescricao);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
