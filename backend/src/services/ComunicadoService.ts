import { prisma } from "../config/prisma";

interface CreateComunicadoData {
  titulo: string;
  mensagem: string;
}

export class ComunicadoService {
  async create(data: CreateComunicadoData) {
    return await prisma.comunicado.create({
      data: {
        titulo: data.titulo,
        mensagem: data.mensagem,
      },
    });
  }
  async findAll() {
  return await prisma.comunicado.findMany({
    orderBy: {
      criadoEm: "desc",
    },
  });
}
  async findById(id: number) {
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
}