import "express";

declare global {
  namespace Express {
    interface Request {
      userId: number;
      userPerfil: "MORADOR" | "SINDICO";
    }
  }
}

export {};