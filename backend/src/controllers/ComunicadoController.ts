import { Request, Response } from "express";
import { ComunicadoService } from "../services/ComunicadoService";

export class ComunicadoController {
  async create(req: Request, res: Response) {
    try {
      const { titulo, mensagem } = req.body;

      const comunicadoService = new ComunicadoService();

      const comunicado = await comunicadoService.create({
        titulo,
        mensagem,
      });

      return res.status(201).json(comunicado);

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
      const comunicadoService = new ComunicadoService();

      const comunicados = await comunicadoService.findAll();

      return res.status(200).json(comunicados);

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

      const comunicadoService = new ComunicadoService();

      const comunicado = await comunicadoService.findById(
        Number(id)
      );

      return res.status(200).json(comunicado);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
          ? error.message
          : "Erro interno",
      });
    }
  }
    async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { titulo, mensagem } = req.body;

      const comunicadoService = new ComunicadoService();

      const comunicado = await comunicadoService.update(
        Number(id),
        titulo,
        mensagem
      );

      return res.status(200).json(comunicado);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Erro interno",
      });
    }
  }

    async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const comunicadoService = new ComunicadoService();

      const resultado =
        await comunicadoService.delete(Number(id));

      return res.status(200).json(resultado);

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