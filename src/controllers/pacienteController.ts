import { Request, Response } from "express";
import { pacienteServices } from "../services/pacienteService";

export const pacienteController = {
  atualizarPaciente: async (req: Request, res: Response) => {
    const user = req.user;
    if (user?.sub !== Number(req.params.id) && user?.role !== "admin") {
      return res.status(403).json({ message: "Acesso negado" });
    }
    try {
      const id = Number(req.params.id);
      const encontrado = await pacienteServices.getPacienteById(id);
      if (!encontrado) {
        return res.status(404).json({ message: "Paciente não encontrado" });
      }
      const { cpf, dataDeNascimento } = req.body;
      const data = {
        cpf,
        birthDate: dataDeNascimento,
      };
      const paciente = await pacienteServices.atualizarPaciente(id, data);
      res.status(200).json(paciente);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },

  getPacienteById: async (req: Request, res: Response) => {
    const user = req.user;
    if (user?.sub !== Number(req.params.id) && user?.role !== "admin") {
      return res.status(403).json({ message: "Acesso negado" });
    }
    try {
      const id = Number(req.params.id);
      const encontrado = await pacienteServices.getPacienteById(id);
      if (!encontrado)
        return res.status(404).json({ message: "Paciente não encontrado" });
      res.status(200).json(encontrado);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },

  listarPacientes: async (req: Request, res: Response) => {
    const user = req.user;
    if (user?.role !== "admin") {
      return res.status(403).json({ message: "Acesso negado" });
    }
    try {
      const pagina = Number(req.query.page) || 1;
      const limite = Number(req.query.limit || 20);
      const skip = (pagina - 1) * limite;
      const pacientes = await pacienteServices.listarPacientes(skip, limite);
      res.status(200).json(pacientes);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  deletarPaciente: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin" && user?.role !== "paciente") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const paciente = await pacienteServices.deletarPaciente(
        user.role === "admin" ? Number(id) : user.sub
      );
      res.status(200).json(paciente);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
  iniciarVideochamada: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { roomId, token } = req.body;
      const statusAtualizado = await pacienteServices.iniciarVideochamada(
        roomId,
        token,
        user.sub
      );
      res.status(200).json(statusAtualizado);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  finalizarVideochamada: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { roomId, token } = req.body;
      const statusAtualizado = await pacienteServices.finalizarVideochamada(
        roomId,
        token,
        user.sub
      );
      res.status(200).json(statusAtualizado);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
};
