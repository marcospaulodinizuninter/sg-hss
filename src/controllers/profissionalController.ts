import { Request, Response } from "express";
import { profissionalService } from "../services/profissionalService";

export const profissionalController = {
  getProfissionalById: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin" && user.role !== "profissional") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const profissional = await profissionalService.getProfissionalById(
        user.role === "admin" ? Number(id) : user.sub
      );
      res.status(200).json(profissional);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  listarProfissinais: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const pagina = Number(req.query.page) || 1;
      const limite = Number(req.query.limit || 20);
      const skip = (pagina - 1) * limite;
      const profissinais = await profissionalService.listarProfissionais(
        skip,
        limite
      );
      res.status(200).json(profissinais);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  atualizarProfissional: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin" && user.role !== "profissional") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role === "profissional" && user.sub !== Number(req.params.id)) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const { hospitalId, especialidade, crm } = req.body;
      const profissional = await profissionalService.atualizarProfissional(
        Number(id),
        hospitalId,
        especialidade,
        crm,
        user.role === "admin"
      );
      res.status(200).json(profissional);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  deletarProfissional: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin" && user.role !== "profissional") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const profissional = await profissionalService.deletarProfissional(
        user.role === "admin" ? Number(id) : user.sub
      );
      res.status(200).json(profissional);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
