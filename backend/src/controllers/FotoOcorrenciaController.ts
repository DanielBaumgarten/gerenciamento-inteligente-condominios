import { Request, Response } from "express";
import { FotoOcorrenciaService } from "../services/FotoOcorrenciaService";

export class FotoOcorrenciaController {
  async upload(req: Request, res: Response): Promise<void> {
    try {
      const ocorrenciaId = Number(req.params.id);

      const arquivos = req.files as Express.Multer.File[];

      const service = new FotoOcorrenciaService();

      const fotos = await service.uploadFotos(
        ocorrenciaId,
        req.userId,
        arquivos
      );

      res.status(201).json({
        message: "Fotos enviadas com sucesso",
        fotos,
      });
    } catch (error) {
    const mensagem =
    error instanceof Error
      ? error.message
      : "Erro interno";

  const status =
    mensagem === "Ocorrência não encontrada" ? 404 :
    mensagem === "Acesso negado" ? 403 :
    mensagem === "Erro interno" ? 500 : 400;

  res.status(status).json({
    error: status === 500 ? "Erro interno" : mensagem,
  });
}
  }
}