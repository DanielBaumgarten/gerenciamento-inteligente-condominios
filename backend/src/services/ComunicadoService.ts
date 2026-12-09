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

  
  async update(
  id: number,
  titulo: string,
  mensagem: string
) 
  {
    const comunicado = await prisma.comunicado.findUnique({
      where: {
        id,
      },
    });

    if (!comunicado) {
      throw new Error("Comunicado não encontrado");
    }

    return await prisma.comunicado.update({
      where: {
        id,
      },
      data: {
        titulo,
        mensagem,
      },
    });
  }
    async delete(id: number) {
    const comunicado = await prisma.comunicado.findUnique({
      where: {
        id,
      },
    });

    if (!comunicado) {
      throw new Error("Comunicado não encontrado");
    }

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