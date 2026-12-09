import { Request, Response } from "express";
import { MoradorService } from "../services/MoradorService";

const moradorService = new MoradorService();

function tratarErro(res: Response, error: unknown): void {
  const mensagem =
    error instanceof Error ? error.message : "Erro interno";

  const status =
    mensagem === "Morador não encontrado" ? 404 :
    mensagem.includes("Não é possível excluir") ? 409 :
    mensagem === "Email já cadastrado" ? 409 :
    mensagem === "Erro interno" ? 500 : 400;

  res.status(status).json({ error: mensagem });
}

export class MoradorController {

  async create(req: Request, res: Response): Promise<void> {
    try {
      const morador = await moradorService.create(req.body);
      res.status(201).json(morador);
    } catch (error) {
      tratarErro(res, error);
    }
  }

  async findAll(req: Request, res: Response): Promise<void> {
    try {
      const moradores = await moradorService.findAll();
      res.status(200).json(moradores);
    } catch (error) {
      tratarErro(res, error);
    }
  }

  async findById(req: Request, res: Response): Promise<void> {
    try {
      const morador = await moradorService.findById(
        Number(req.params.id)
      );

      res.status(200).json(morador);
    } catch (error) {
      tratarErro(res, error);
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const morador = await moradorService.update(
        Number(req.params.id),
        req.body
      );

      res.status(200).json(morador);
    } catch (error) {
      tratarErro(res, error);
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const resultado = await moradorService.delete(
        Number(req.params.id)
      );

      res.status(200).json(resultado);
    } catch (error) {
      tratarErro(res, error);
    }
  }
}