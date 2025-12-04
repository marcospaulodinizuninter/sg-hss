import { Request, Response } from "express";
import { autenticarCliente } from "../services/autenticarService";

export const autenticarController = {
  cadastrar: async (req: Request, res: Response) => {
    const { nome, email, senha, cpf, role } = req.body;
    try {
      const novoCliente = await autenticarCliente.cadastrar(
        nome,
        email,
        senha,
        cpf,
        role.toLowerCase()
      );
      return res.status(201).json(novoCliente);
    } catch (error: any) {
      return res.status(400).json({ mensagem: error.message });
    }
  },
  logar: async (req: Request, res: Response) => {
    const { email, senha } = req.body;
    try {
      const resultado = await autenticarCliente.logar(email, senha);
      res.cookie("session_id", resultado.token, {
        httpOnly: true,
        expires: new Date(Date.now() + 864000000),
        secure: true,
      });
      return res.status(200).json(resultado);
    } catch (error: any) {
      return res.status(400).json({ mensagem: error.message });
    }
  },
  cadastrarAdmin: async (req: Request, res: Response) => {
    const { nome, email, senha, cpf } = req.body;
    try {
      const novoAdmin = await autenticarCliente.cadastrarAdmin(
        nome,
        email,
        senha,
        cpf,
        "admin"
      );
      return res.status(201).json(novoAdmin);
    } catch (error: any) {
      return res.status(400).json({ mensagem: error.message });
    }
  },
  atualizar: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin" && user.sub !== Number(req.params.id)) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const { nome, email, senha, cpf, role } = req.body;
      const usuarioAtualizado = await autenticarCliente.atualizar(
        Number(id),
        nome,
        email,
        senha,
        cpf,
        role,
        user.role === "admin"
      );
      return res.status(200).json(usuarioAtualizado);
    } catch (error: any) {
      return res.status(400).json({ mensagem: error.message });
    }
  },
  deletar: async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      if (user.role !== "admin" && user.sub !== Number(req.params.id)) {
        return res.status(403).json({ message: "Acesso negado" });
      }
      const { id } = req.params;
      const usuarioDeletado = await autenticarCliente.deletar(
        Number(id),
        user.role === "admin"
      );
      return res.status(200).json(usuarioDeletado);
    } catch (error: any) {
      return res.status(400).json({ mensagem: error.message });
    }
  },
};
