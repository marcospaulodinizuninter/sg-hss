import { Request, Response } from "express";
import { leitoService } from "../services/leitoService";

export const leitoController = {
  criarLeito: async (req: Request, res: Response) => {
    try {
      const { hospitalId, quartoId, tipoLeito, status, nome } = req.body;
      const novoLeito = await leitoService.criarLeito(
        nome,
        quartoId,
        hospitalId,
        status,
        tipoLeito
      );
      res.status(201).json(novoLeito);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  alterarStatusLeito: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { leitoId, status, pacienteId } = req.body;
      const leitoAtualizado = await leitoService.alterarStatusLeito(
        leitoId,
        status.toLowerCase(),
        pacienteId
      );
      res.status(200).json(leitoAtualizado);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  alterarLeito: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { leitoId, nome, tipoLeito, status } = req.body;
      const data = {
        name: nome,
        type: tipoLeito,
        status: status,
      };
      const leitoAtualizado = await leitoService.alterarLeito(leitoId, data);
      res.status(200).json(leitoAtualizado);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
  listarLeitosPeloQuarto: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { quartoId } = req.params;
      const leitos = await leitoService.listarLeitosPeloQuarto(
        Number(quartoId)
      );
      res.status(200).json(leitos);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },

  removerLeito: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { leitoId } = req.params;
      const leitoRemovido = await leitoService.removerLeito(Number(leitoId));
      res.status(200).json(leitoRemovido);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  },
};
