import {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";

import multer from "multer";

export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // ERROS DO MULTER
  if (error instanceof multer.MulterError) {
    switch (error.code) {
      case "LIMIT_FILE_SIZE":
        res.status(413).json({
          error: "Cada imagem deve ter no máximo 5 MB.",
        });
        return;

      case "LIMIT_FILE_COUNT":
        res.status(400).json({
          error: "Você pode enviar no máximo duas imagens.",
        });
        return;

      case "LIMIT_UNEXPECTED_FILE":
        res.status(400).json({
          error: "Campo de upload inválido ou excesso de imagens.",
        });
        return;

      case "LIMIT_PART_COUNT":
        res.status(400).json({
          error: "Quantidade de campos excedida.",
        });
        return;

      default:
        res.status(400).json({
          error: "Erro ao processar as imagens enviadas.",
        });
        return;
    }
  }

  // ERRO DE FORMATO DE IMAGEM
  if (
    error instanceof Error &&
    error.message === "Formato inválido. Envie JPG, PNG ou WEBP."
  ) {
    res.status(400).json({
      error: error.message,
    });
    return;
  }

  // ERROS INESPERADOS
  console.error("Erro não tratado na API:", error);

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
};