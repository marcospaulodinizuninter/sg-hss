import { prisma } from "../prisma/cliente";
import { compararSenha } from "../utils/compararSenha";
import { criptografarSenha } from "../utils/criptografarSenha";
import { assinarToken } from "../utils/jwt";
import { config } from "../config";

export const autenticarCliente = {
  cadastrar: async (
    nome: string,
    email: string,
    senha: string,
    cpf: string,
    role = "paciente",
    dataDeNascimento?: string,
    crm?: string,
    especialidade?: string,
    unidade?: number
  ): Promise<{ id: number; nome: string; cpf: string }> => {
    const existe = await prisma.user.findUnique({ where: { email } });
    if (existe) {
      throw new Error("Email já cadastrado");
    }

    const senhaCriptografada = await criptografarSenha(senha);
    const novoCliente = await prisma.user.create({
      data: {
        name: nome,
        email,
        password: senhaCriptografada,
        role,
        cpf,
      },
    });
    if (role === "paciente") {
      await prisma.paciente.create({
        data: {
          userId: novoCliente.id,
          birthDate: dataDeNascimento ? new Date(dataDeNascimento) : undefined,
        },
      });
    } else if (role === "profissional") {
      await prisma.profissional.create({
        data: {
          userId: novoCliente.id,
          crm,
          specialty: especialidade,
          unitId: unidade,
        },
      });
    }
    return {
      id: novoCliente.id,
      nome: novoCliente.name,
      cpf: cpf,
    };
  },

  logar: async (email: string, senha: string): Promise<{ token: string }> => {
    const usuario = await prisma.user.findUnique({ where: { email } });
    if (!usuario) {
      throw new Error("Usuário não encontrado");
    }
    const senhaValida = await compararSenha(senha, usuario.password);
    if (!senhaValida) {
      throw new Error("Credenciais inválidas");
    }

    const token = assinarToken({ sub: usuario.id, role: usuario.role }, {
      expiresIn: 864000,
    } as any);
    return { token };
  },
  cadastrarAdmin: async (
    nome: string,
    email: string,
    senha: string,
    cpf: string,
    role = "admin",
    dataDeNascimento?: string,
    crm?: string,
    especialidade?: string,
    unidade?: number
  ) => {
    const existe = await prisma.user.findFirst({ where: { role: "admin" } });
    if (existe) {
      throw new Error("Acesso negado");
    }
    const novoAdmin = await autenticarCliente.cadastrar(
      nome,
      email,
      senha,
      cpf,
      role,
      dataDeNascimento,
      crm,
      especialidade,
      unidade
    );
    return novoAdmin;
  },
  atualizar: async (
    id: number,
    nome?: string,
    email?: string,
    senha?: string,
    cpf?: string,
    role?: string,
    isAdmin?: boolean
  ) => {
    const usuarioExistente = await prisma.user.findUnique({ where: { id } });
    if (!isAdmin) {
      usuarioExistente?.id !== id &&
        (() => {
          throw new Error("Acesso negado");
        })();
    }
    if (!usuarioExistente) {
      throw new Error("Usuário não encontrado");
    }
    if (email) {
      const emailExistente = await prisma.user.findUnique({ where: { email } });
      if (emailExistente && emailExistente.id !== id) {
        throw new Error("Email já cadastrado");
      }
    }
    const senhaAtualizada = senha
      ? await criptografarSenha(senha)
      : usuarioExistente.password;
    const usuarioAtualizado = await prisma.user.update({
      where: { id },
      data: {
        name: nome || usuarioExistente.name,
        email: email || usuarioExistente.email,
        password: senhaAtualizada,
        role: isAdmin ? role : usuarioExistente.role,
        cpf: cpf || usuarioExistente.cpf,
        updatedAt: new Date(),
      },
    });
    return usuarioAtualizado;
  },
  deletar: async (id: number, isAdmin?: boolean) => {
    const usuarioExistente = await prisma.user.findUnique({ where: { id } });
    if (!isAdmin) {
      usuarioExistente?.id !== id &&
        (() => {
          throw new Error("Acesso negado");
        })();
    }
    if (!usuarioExistente) {
      throw new Error("Usuário não encontrado");
    }
    const usuarioDeletado = await prisma.user.delete({ where: { id } });
    return usuarioDeletado;
  },
};
