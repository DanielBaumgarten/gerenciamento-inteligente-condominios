import { prisma } from "../config/prisma";

interface CreateOcorrenciaData {
  titulo: string;
  descricao: string;
  moradorId: number;
}

export class OcorrenciaService {
  async create(data: CreateOcorrenciaData) {
    const ocorrencia = await prisma.ocorrencia.create({
      data: {
        titulo: data.titulo,
        descricao: data.descricao,
        moradorId: data.moradorId,
      },
    });

    return ocorrencia;
  }
}