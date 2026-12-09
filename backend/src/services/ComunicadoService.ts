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
}