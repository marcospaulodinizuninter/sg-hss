import * as bcrypt from "bcrypt";
import { config } from "../config";

export const criptografarSenha = async (senha: string): Promise<string> => {
  try {
    const sal = await bcrypt.genSalt(Number(config.BCRYPT_SALT));
    const criptografar = await bcrypt.hash(senha, sal);
    return criptografar;
  } catch (error) {
    throw new Error("Erro ao criptografar a senha");
  }
};
