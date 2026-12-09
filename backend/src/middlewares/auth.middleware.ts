
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      error: "Token não informado",
    });

    return;
  }

  const [, token] = authHeader.split(" ");

  if (!token) {
    res.status(401).json({
      error: "Formato do token inválido",
    });

    return;
  }

  try {
    const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET as string
    ) as jwt.JwtPayload;

    if (!decoded.id) {
    res.status(401).json({
        error: "Token inválido",
    });

    return;
}

req.userId = Number(decoded.id);

    req.userId = Number(decoded.id);

    next();
  } catch {
    res.status(401).json({
      error: "Token inválido",
    });

    return;
  }
}
