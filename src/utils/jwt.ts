import jwt from "jsonwebtoken";
import { config } from "../config/index";

export const assinarToken = (payload: object, opts?: jwt.SignOptions) => {
  return jwt.sign(payload, config.JWT_SECRET, opts);
};

export const verificarToken = <T = any>(token: string): T => {
  return jwt.verify(token, config.JWT_SECRET) as T;
};
