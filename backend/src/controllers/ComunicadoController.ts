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
}