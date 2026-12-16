import { Request, Response } from "express";
import { StatusOcorrencia } from "@prisma/client";
import { OcorrenciaService } from "../services/OcorrenciaService";


const ocorrenciaService = new OcorrenciaService();

// Tratamento centralizado de erros
function tratarErro(res: Response, error: unknown): void {
  const mensagem =
    error instanceof Error ? error.message : "";

  // Ocorrência não encontrada
  if (mensagem === "Ocorrência não encontrada") {
    res.status(404).json({
      error: mensagem,
    });
    return;
  }

  // Acesso negado
  if (mensagem === "Acesso negado") {
    res.status(403).json({
      error: mensagem,
    });
    return;
  }

  // Erros de validação conhecidos
  const errosValidacao = [
    "ID inválido",
    "Título e descrição são obrigatórios",
    "Status inválido",
  ];

  if (errosValidacao.includes(mensagem)) {
    res.status(400).json({
      error: mensagem,
    });
    return;
  }

  // Erros inesperados do Prisma ou servidor
  console.error("Erro interno em Ocorrências:", error);

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
}

export class OcorrenciaController {

  // CRIAR OCORRÊNCIA
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { titulo, descricao } = req.body ?? {};

      // Validar os campos obrigatórios
      if (
        typeof titulo !== "string" ||
        typeof descricao !== "string" ||
        !titulo.trim() ||
        !descricao.trim()
      ) {
        res.status(400).json({
          error: "Título e descrição são obrigatórios",
        });
        return;
      }

      const ocorrencia = await ocorrenciaService.create({
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        moradorId: req.userId,
      });

      res.status(201).json(ocorrencia);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // LISTAR OCORRÊNCIAS
  async findAll(req: Request, res: Response): Promise<void> {
    try {
      const ocorrencias = await ocorrenciaService.findAll(
        req.userId,
        req.userPerfil
      );

      res.status(200).json(ocorrencias);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // BUSCAR OCORRÊNCIA POR ID
  async findById(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const ocorrencia = await ocorrenciaService.findById(
        id,
        req.userId,
        req.userPerfil
      );

      res.status(200).json(ocorrencia);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // ATUALIZAR STATUS
  async updateStatus(req: Request, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);
    const { status } = req.body ?? {};

    // Validar ID
    if (!Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({
        error: "ID inválido",
      });
      return;
    }

    // Validar status recebido
    if (
      typeof status !== "string" ||
      !Object.values(StatusOcorrencia).some(
        (valor) => valor === status
      )
    ) {
      res.status(400).json({
        error: "Status inválido",
      });
      return;
    }

    const ocorrencia = await ocorrenciaService.updateStatus(
      id,
      status as StatusOcorrencia
    );

    res.status(200).json(ocorrencia);

  } catch (error) {
    tratarErro(res, error);
  }
}

}