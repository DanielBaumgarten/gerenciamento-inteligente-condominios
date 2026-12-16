import { Request, Response } from "express";
import { FotoOcorrenciaService } from "../services/FotoOcorrenciaService";

export class FotoOcorrenciaController {
  async upload(req: Request, res: Response): Promise<void> {
    try {
      const ocorrenciaId = Number(req.params.id);
      const arquivos = req.files as Express.Multer.File[] | undefined;

      // Validar o ID da ocorrência
      if (!Number.isSafeInteger(ocorrenciaId) || ocorrenciaId <= 0) {
        res.status(400).json({
          error: "ID da ocorrência inválido",
        });
        return;
      }

      // Verificar se foram enviadas imagens
      if (!arquivos || arquivos.length === 0) {
        res.status(400).json({
          error: "Nenhuma imagem enviada",
        });
        return;
      }

      // Validar a quantidade de imagens
      if (arquivos.length > 2) {
        res.status(400).json({
          error: "Máximo de duas imagens por envio",
        });
        return;
      }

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
        error instanceof Error ? error.message : "";

      // Ocorrência inexistente
      if (mensagem === "Ocorrência não encontrada") {
        res.status(404).json({
          error: mensagem,
        });
        return;
      }

      // Ocorrência pertence a outro morador
      if (mensagem === "Acesso negado") {
        res.status(403).json({
          error: mensagem,
        });
        return;
      }

      // Erros de validação conhecidos
      const errosValidacao = [
        "ID da ocorrência inválido",
        "Nenhuma imagem enviada",
        "Máximo de duas imagens por envio",
        "Esta ocorrência permite no máximo duas fotos",
      ];

      if (errosValidacao.includes(mensagem)) {
        res.status(400).json({
          error: mensagem,
        });
        return;
      }

      // Erros inesperados do Prisma ou Cloudinary
      console.error("Erro interno no upload de fotos:", error);

      res.status(500).json({
        error: "Erro interno ao enviar as fotos.",
      });
    }
  }
}