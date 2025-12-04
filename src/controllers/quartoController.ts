import { Request, Response } from "express";
import { quartosService } from "../services/quartosService";

export const quartosController = {
  cadastrarQuarto: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { nome, hospitalId, tipo, capacidade } = req.body;
      const novoQuarto = await quartosService.cadastrarQuarto(
        hospitalId,
        nome,
        tipo,
        capacidade
      );
      return res.status(201).json({ novoQuarto });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  listarQuartos: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const pagina = Number(req.query.page) || 1;
      const limite = Number(req.query.limit || 20);
      const skip = (pagina - 1) * limite;
      const quartos = await quartosService.listarQuartos(skip, limite);
      return res.status(201).json({ quartos });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  editarQuarto: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const { nome, tipo, capacidade } = req.body;
      const data = {
        name: nome,
        type: tipo,
        capacity: capacidade,
      };
      const novoQuarto = await quartosService.editarQuarto(Number(id), data);
      return res.status(201).json({ novoQuarto });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  deletarQuarto: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const novoQuarto = await quartosService.deletarQuarto(Number(id));
      return res.status(201).json({ novoQuarto });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
