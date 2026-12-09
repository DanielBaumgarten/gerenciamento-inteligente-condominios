import { Request, Response } from "express";
import { OcorrenciaService } from "../services/OcorrenciaService";

export class OcorrenciaController {

  // CRIAR OCORRÊNCIA
  async create(req: Request, res: Response) {
    try {
      const { titulo, descricao } = req.body;

      const ocorrenciaService = new OcorrenciaService();

      const ocorrencia = await ocorrenciaService.create({
        titulo,
        descricao,
        moradorId: req.userId,
      });

      return res.status(201).json(ocorrencia);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Erro interno",
      });
    }
  }

  // LISTAR OCORRÊNCIAS
  async findAll(req: Request, res: Response) {
    try {
      const ocorrenciaService = new OcorrenciaService();

      const ocorrencias = await ocorrenciaService.findAll(
        req.userId,
        req.userPerfil
      );

      return res.status(200).json(ocorrencias);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Erro interno",
      });
    }
  }

  // BUSCAR POR ID
  async findById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const ocorrenciaService = new OcorrenciaService();

      const ocorrencia = await ocorrenciaService.findById(
        id,
        req.userId,
        req.userPerfil
      );

      return res.status(200).json(ocorrencia);

    } catch (error) {
      const mensagem =
        error instanceof Error
          ? error.message
          : "Erro interno";

      const status =
        mensagem === "Acesso negado" ? 403 :
        mensagem === "Ocorrência não encontrada" ? 404 : 400;

      return res.status(status).json({
        error: mensagem,
      });
    }
  }

  // ATUALIZAR STATUS
  async updateStatus(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;

      const ocorrenciaService = new OcorrenciaService();

      const ocorrencia = await ocorrenciaService.updateStatus(
        id,
        status
      );

      return res.status(200).json(ocorrencia);

    } catch (error) {
      const mensagem =
        error instanceof Error
          ? error.message
          : "Erro interno";

      const status =
        mensagem === "Ocorrência não encontrada" ? 404 : 400;

      return res.status(status).json({
        error: mensagem,
      });
    }
  }
}

