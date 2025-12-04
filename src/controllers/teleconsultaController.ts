import { Request, Response } from "express";
import { teleconsultaService } from "../services/teleconsultaService";

export const teleconsultaController = {
  listarTeleconsultas: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const teleconsultas = await teleconsultaService.listarTeleconsultas(
        user.sub
      );
      res.status(200).json(teleconsultas);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  criarTeleconsulta: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }

      const { consultaId, metadata } = req.body;
      const sessao = await teleconsultaService.criarTeleconsulta(
        consultaId,
        metadata
      );
      res.status(201).json(sessao);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  atualizarTeleconsulta: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { teleconsultaId, metadata } = req.body;
      const sessao = await teleconsultaService.atualizarTeleconsulta(
        teleconsultaId,
        metadata
      );
      res.status(200).json(sessao);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
