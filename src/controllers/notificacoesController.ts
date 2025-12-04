import { Request, Response } from "express";
import { notificacoesService } from "../services/notificacoesService";

export const notificacoesController = {
  listarNotificacoes: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const notificacoes = await notificacoesService.listarNotificacoes(
        user.sub
      );
      res.status(200).json(notificacoes);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  },
};
