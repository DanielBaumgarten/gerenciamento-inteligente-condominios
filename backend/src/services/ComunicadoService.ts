import { prisma } from "../config/prisma";
import { EmailService } from "./EmailService";

interface CreateComunicadoData {
  titulo: string;
  mensagem: string;
}

export class ComunicadoService {

  async create(data: CreateComunicadoData) {

    if (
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

    const moradores = await prisma.morador.findMany({
      select: {
        email: true,
      },
    });

    const emailService = new EmailService();

    const destinatarios = process.env.RESEND_TEST_EMAIL
      ? [process.env.RESEND_TEST_EMAIL]
      : [];

    const notificacoes = await emailService.enviarComunicado(
      comunicado.titulo,
      comunicado.mensagem,
      destinatarios
    );

    return {
      comunicado,
      notificacoes,
    };
  }

  async findAll() {
    return await prisma.comunicado.findMany({
      orderBy: {
        criadoEm: "desc",
      },
    });
  }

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

    return await prisma.comunicado.update({
      where: {
        id,
      },
      data: {
        titulo: titulo.trim(),
        mensagem: mensagem.trim(),
      },
    });
  }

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