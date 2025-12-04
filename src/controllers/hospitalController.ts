import { Request, Response } from "express";
import { hospitalService } from "../services/hospitalService";

export const hospitalController = {
  cadastrarHospital: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { nome, cidade, endereco } = req.body;
      const novoHospital = await hospitalService.cadastrarHospital(
        nome,
        cidade,
        endereco
      );
      res.status(201).json(novoHospital);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  listarHospital: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const pagina = Number(req.query.page) || 1;
      const limite = Number(req.query.limit || 20);
      const skip = (pagina - 1) * limite;
      const hospitais = await hospitalService.listarHospital(skip, limite);
      res.status(200).json(hospitais);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  getHospitalById: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const hospital = await hospitalService.getHospitalById(Number(id));
      res.status(200).json(hospital);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  atualizarHospital: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const { nome, cidade, endereco } = req.body;
      const data = {
        name: nome,
        city: cidade,
        address: endereco,
      };
      const hospital = await hospitalService.atualizarHospital(
        Number(id),
        data
      );
      res.status(200).json(hospital);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  deletarHospital: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const hospital = await hospitalService.deletarHospital(Number(id));
      res.status(200).json(hospital);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
};
