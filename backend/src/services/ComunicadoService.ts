import { prisma } from "../config/prisma";
import { EmailService } from "./EmailService";

interface CreateComunicadoData {
  titulo: string;
  mensagem: string;
}

export class ComunicadoService {

  // ENVIAR NOTIFICAÇÃO DE TESTE
  private async notificar(
    titulo: string,
    mensagem: string
  ) {
    const destinatarios = process.env.RESEND_TEST_EMAIL
      ? [process.env.RESEND_TEST_EMAIL]
      : [];

    const emailService = new EmailService();

    return emailService.enviarComunicado(
      titulo,
      mensagem,
      destinatarios
    );
  }

  // CRIAR COMUNICADO
  async create(data: CreateComunicadoData) {
    if (
      !data ||
      typeof data.titulo !== "string" ||
      typeof data.mensagem !== "string" ||
      !data.titulo.trim() ||
      !data.mensagem.trim()
    ) {
      throw new Error("Título e mensagem são obrigatórios");
    }

    const comunicado = await prisma.comunicado.create({
      data: {
        titulo: data.titulo.trim(),
        mensagem: data.mensagem.trim(),
      },
    });

    const notificacoes = await this.notificar(
      `Novo comunicado: ${comunicado.titulo}`,
      comunicado.mensagem
    );

    return {
      comunicado,
      notificacoes,
    };
  }

  // LISTAR COMUNICADOS
  async findAll() {
    return prisma.comunicado.findMany({
      orderBy: [
        {
          atualizadoEm: "desc",
        },
        {
          id: "desc",
        },
      ],
    });
  }

  // BUSCAR COMUNICADO POR ID
  async findById(id: number) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    const comunicado = await prisma.comunicado.findUnique({
      where: {
        id,
      },
    });

    if (!comunicado) {
      throw new Error("Comunicado não encontrado");
    }

    return comunicado;
  }

  // ATUALIZAR COMUNICADO E ENVIAR E-MAIL
  async update(
    id: number,
    titulo: string,
    mensagem: string
  ) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    if (
      typeof titulo !== "string" ||
      typeof mensagem !== "string" ||
      !titulo.trim() ||
      !mensagem.trim()
    ) {
      throw new Error("Título e mensagem são obrigatórios");
    }

    await this.findById(id);

    // Atualizar comunicado no PostgreSQL
    const comunicado = await prisma.comunicado.update({
      where: {
        id,
      },
      data: {
        titulo: titulo.trim(),
        mensagem: mensagem.trim(),
      },
    });

    // Notificar sobre a atualização
    const notificacoes = await this.notificar(
      `Comunicado atualizado: ${comunicado.titulo}`,
      comunicado.mensagem
    );

    return {
      comunicado,
      notificacoes,
    };
  }

  // EXCLUIR COMUNICADO
  async delete(id: number) {
    await this.findById(id);

    await prisma.comunicado.delete({
      where: {
        id,
      },
    });

    return {
      message: "Comunicado removido com sucesso",
    };
  }
}