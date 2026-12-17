import { Request, Response } from "express";
import { MoradorService } from "../services/MoradorService";

const moradorService = new MoradorService();

// TRATAMENTO CENTRALIZADO DE ERROS
function tratarErro(res: Response, error: unknown): void {
  const mensagem =
    error instanceof Error ? error.message : "";

  // MORADOR NÃO ENCONTRADO
  if (mensagem === "Morador não encontrado") {
    res.status(404).json({
      error: mensagem,
    });
    return;
  }

  // E-MAIL DUPLICADO
  if (mensagem === "Email já cadastrado") {
    res.status(409).json({
      error: "E-mail já cadastrado",
    });
    return;
  }

  // EXCLUSÃO BLOQUEADA
  if (
    mensagem ===
    "Não é possível excluir um morador que possui ocorrências cadastradas"
  ) {
    res.status(409).json({
      error: mensagem,
    });
    return;
  }

  // ERROS DE VALIDAÇÃO CONHECIDOS
  const errosValidacao = [
    "ID inválido",
    "Dados inválidos",
    "Informe pelo menos um campo para atualizar",
    "nome inválido",
    "email inválido",
    "apartamento inválido",
    "Dados inválidos. Informe nome, email, apartamento e senha com pelo menos 8 caracteres",
  ];

  if (errosValidacao.includes(mensagem)) {
    res.status(400).json({
      error: mensagem,
    });
    return;
  }

  // ERROS INTERNOS DO PRISMA OU SERVIDOR
  console.error("Erro interno em Moradores:", error);

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
}

export class MoradorController {

  // CADASTRAR MORADOR
  async create(req: Request, res: Response): Promise<void> {
    try {
      const dados = req.body;

      if (
        !dados ||
        typeof dados !== "object" ||
        Array.isArray(dados)
      ) {
        res.status(400).json({
          error: "Dados inválidos",
        });
        return;
      }

      const morador = await moradorService.create(dados);

      res.status(201).json(morador);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // LISTAR MORADORES
  async findAll(req: Request, res: Response): Promise<void> {
    try {
      const moradores = await moradorService.findAll();

      res.status(200).json(moradores);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // BUSCAR MORADOR POR ID
  async findById(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const morador = await moradorService.findById(id);

      res.status(200).json(morador);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  // ATUALIZAR MORADOR
  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const dados = req.body;

      if (
        !dados ||
        typeof dados !== "object" ||
        Array.isArray(dados)
      ) {
        res.status(400).json({
          error: "Dados inválidos",
        });
        return;
      }

      const morador = await moradorService.update(id, dados);

      res.status(200).json(morador);

    } catch (error) {
      tratarErro(res, error);
    }
  }

  async alterarMinhaSenha(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      senhaAtual,
      novaSenha,
      confirmarSenha,
    } = req.body ?? {};

    const resultado = await moradorService.alterarMinhaSenha(
      req.userId,
      senhaAtual,
      novaSenha,
      confirmarSenha
    );

    res.status(200).json(resultado);

  } catch (error) {
    const mensagem =
      error instanceof Error ? error.message : "";

    const errosValidacao = [
      "Preencha todos os campos de senha",
      "A nova senha deve ter pelo menos 8 caracteres",
      "As novas senhas não coincidem",
      "A nova senha deve ser diferente da senha atual",
    ];

    if (errosValidacao.includes(mensagem)) {
      res.status(400).json({
        error: mensagem,
      });
      return;
    }

    if (mensagem === "Senha atual incorreta") {
      res.status(401).json({
        error: mensagem,
      });
      return;
    }

    if (mensagem === "Morador não encontrado") {
      res.status(404).json({
        error: mensagem,
      });
      return;
    }

    console.error("Erro ao alterar senha:", error);

    res.status(500).json({
      error: "Erro interno do servidor.",
    });
  }
}

  // EXCLUIR MORADOR
  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
          error: "ID inválido",
        });
        return;
      }

      const resultado = await moradorService.delete(id);

      res.status(200).json(resultado);

    } catch (error) {
      tratarErro(res, error);
    }
  }
}