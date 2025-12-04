import { Request, Response } from "express";
import { disponibilidadeService } from "../services/disponibilidadeService";

export const disponibilidadeController = {
  criarDisponibilidade: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { comecaEm, terminaEm, profissionalId } = req.body;
      const disponibilidade = await disponibilidadeService.criarDisponibilidade(
        profissionalId,
        comecaEm,
        terminaEm,
      );
      res.status(201).json(disponibilidade);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  alterarDisponibilidade: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional" && user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { comecaEm, terminaEm, profissionalId } = req.body;
      const disponibilidade =
        await disponibilidadeService.alterarDisponibilidade(
          profissionalId,
          comecaEm,
          terminaEm,
        );
      res.status(200).json(disponibilidade);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
