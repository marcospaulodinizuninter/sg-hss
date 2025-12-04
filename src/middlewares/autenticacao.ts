import { Request, Response, NextFunction } from "express";
import { verificarToken } from "../utils/jwt";

interface UserPayload {
  sub: number;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export const autenticarMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const sessionToken = req.cookies.session_id;
  if (!sessionToken) {
    return res.status(401).json({ message: "Não autorizado" });
  }
  try {
    const payload = verificarToken(sessionToken);
    (req as any).user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido" });
  }
};

export const requerirRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const usuario = (req as any).user;
    if (!usuario) return res.status(401).json({ message: "Não autorizado" });
    if (usuario.role !== role && usuario.role !== "admin")
      return res.status(403).json({ message: "Proibido" });
    next();
  };
};
