import { Request, Response } from "express";
import { ComunicadoService } from "../services/ComunicadoService";

const comunicadoService = new ComunicadoService();

// Tratamento centralizado de erros
function tratarErro(
  res: Response,
  error: unknown
): void {
  const mensagem =
    error instanceof Error ? error.message : "";

  // Comunicado não encontrado
  if (mensagem === "Comunicado não encontrado") {
    res.status(404).json({
      error: mensagem,
    });
    return;
  }

  // Erros de validação
  const errosValidacao = [
    "ID inválido",
    "Título e mensagem são obrigatórios",
  ];

  if (errosValidacao.includes(mensagem)) {
    res.status(400).json({
      error: mensagem,
    });
    return;
  }

  // Falhas inesperadas do Prisma, Resend ou servidor
  console.error("Erro interno em Comunicados:", error);

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
}

export class ComunicadoController {

  // CRIAR COMUNICADO
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { titulo, mensagem } = req.body ?? {};

      if (
        typeof titulo !== "string" ||
        typeof mensagem !== "string" ||
        !titulo.trim() ||
        !mensagem.trim()
      ) {
        res.status(400).json({
          error: "Título e mensagem são obrigatórios",
        });
        return;
      }

      const resultado = await comunicadoService.create({
        titulo,
        mensagem,
      });

      res.status(201).json(resultado);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // LISTAR COMUNICADOS
  async findAll(req: Request, res: Response): Promise<void> {
    try {
      const comunicados = await comunicadoService.findAll();

      res.status(200).json(comunicados);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // BUSCAR COMUNICADO POR ID
  async findById(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const comunicado = await comunicadoService.findById(id);

      res.status(200).json(comunicado);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // ATUALIZAR COMUNICADO
  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      const { titulo, mensagem } = req.body ?? {};

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      if (
        typeof titulo !== "string" ||
        typeof mensagem !== "string" ||
        !titulo.trim() ||
        !mensagem.trim()
      ) {
        res.status(400).json({
          error: "Título e mensagem são obrigatórios",
        });
        return;
      }

      const resultado = await comunicadoService.update(
        id,
        titulo,
        mensagem
      );

      res.status(200).json(resultado);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // EXCLUIR COMUNICADO
  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const resultado = await comunicadoService.delete(id);

      res.status(200).json(resultado);

    } catch (error) {
      tratarErro(res, error);
    }
  }
}