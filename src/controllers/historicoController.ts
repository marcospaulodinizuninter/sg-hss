import { Request, Response } from "express";
import { historicoService } from "../services/historicoService";

export const historicoController = {
  buscarHistoricoPorPaciente: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { pacienteId } = req.params;
      const historico = await historicoService.buscarHistoricoPorPaciente(
        Number(pacienteId)
      );
      res.status(200).json(historico);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  buscarHistoricoDoPaciente: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const historico = await historicoService.buscarHistoricoPorPaciente(
        Number(user.sub)
      );
      res.status(200).json(historico);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
};
