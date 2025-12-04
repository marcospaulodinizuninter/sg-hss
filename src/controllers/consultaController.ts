import { Request, Response } from "express";
import { consultaServices } from "../services/consultaService";

export const consultaController = {
  listarConsultas: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const consultas = await consultaServices.listarConsultas(user.sub);
      res.status(200).json(consultas);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  listarConsultasProfissional: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "profissional") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const consultas = await consultaServices.listarConsultasProfissional(
        user.sub
      );
      res.status(200).json(consultas);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  agendarConsulta: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { pacienteId, profissionalId, agendadoPara, unitId, notas, vc } =
        req.body;
      const consulta = await consultaServices.agendarConsulta(
        pacienteId,
        profissionalId,
        agendadoPara,
        unitId,
        notas,
        vc
      );
      res.status(201).json(consulta);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  atualizarConsulta: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { consultaId, agendadoPara, notas, status } = req.body;
      const data = {
        status,
        notes: notas,
        scheduledAt: agendadoPara,
      };
      const consulta = await consultaServices.atualizarConsulta(
        consultaId,
        data,
        user.sub
      );
      res.status(200).json(consulta);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  cancelarConsulta: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { consultaId, canceladoPor, motivo } = req.body;
      const consulta = await consultaServices.cancelarConsulta(
        consultaId,
        canceladoPor,
        motivo
      );
      res.status(200).json(consulta);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
};
