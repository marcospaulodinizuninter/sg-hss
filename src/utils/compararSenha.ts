import * as bcrypt from "bcrypt";

export const compararSenha = async (
  senha: string,
  senhaCriptopgrafada: string
): Promise<boolean> => {
  try {
    const resultado = await bcrypt.compare(senha, senhaCriptopgrafada);
    return resultado;
  } catch (error) {
    return false;
  }
};
