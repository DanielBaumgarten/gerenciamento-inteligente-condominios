import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      error: "Token não informado",
    });
    return;
  }

  const partes = authHeader.split(" ");

  if (
    partes.length !== 2 ||
    partes[0] !== "Bearer" ||
    !partes[1]
  ) {
    res.status(401).json({
      error: "Formato do token inválido",
    });
    return;
  }

  const token = partes[1];

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({
      error: "Configuração de autenticação indisponível",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);

    if (
      typeof decoded === "string" ||
      !Number.isSafeInteger(decoded.id) ||
      decoded.id <= 0 ||
      (decoded.perfil !== "MORADOR" &&
        decoded.perfil !== "SINDICO")
    ) {
      res.status(401).json({
        error: "Token inválido",
      });
      return;
    }

    req.userId = decoded.id;
    req.userPerfil = decoded.perfil;

    next();
  } catch {
    res.status(401).json({
      error: "Token inválido ou expirado",
    });
  }
}