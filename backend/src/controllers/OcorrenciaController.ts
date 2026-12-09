import { Request, Response } from "express";
import { OcorrenciaService } from "../services/OcorrenciaService";

export class OcorrenciaController {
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
  async findAll(req: Request, res: Response) {
  try {
    const ocorrenciaService = new OcorrenciaService();

    const ocorrencias = await ocorrenciaService.findAll();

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

    async findById(req: Request, res: Response) {
    try {
     const { id } = req.params;

     const ocorrenciaService = new OcorrenciaService();

     const ocorrencia = await ocorrenciaService.findById(
        Number(id)
        );

        return res.status(200).json(ocorrencia);

    } catch (error) {
      return res.status(400).json({
        error:
            error instanceof Error
            ? error.message
            : "Erro interno",
        });
    }
    
    }
    async updateStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const ocorrenciaService = new OcorrenciaService();

    const ocorrencia = await ocorrenciaService.updateStatus(
      Number(id),
      status
    );

    return res.status(200).json(ocorrencia);

  } catch (error) {
    return res.status(400).json({
      error:
        error instanceof Error
          ? error.message
          : "Erro interno",
    });
  }
}
}

