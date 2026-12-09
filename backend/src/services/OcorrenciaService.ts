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
  async findAll() {
  return await prisma.ocorrencia.findMany({
    include: {
      morador: {
        select: {
          id: true,
          nome: true,
          email: true,
          apartamento: true,
        },
      },
    },
  });
}

async findById(id: number) {
  const ocorrencia = await prisma.ocorrencia.findUnique({
    where: {
      id,
    },
    include: {
      morador: {
        select: {
          id: true,
          nome: true,
          email: true,
          apartamento: true,
        },
      },
    },
  });

  if (!ocorrencia) {
    throw new Error("Ocorrência não encontrada");
  }

  return ocorrencia;
}

  async updateStatus(
  id: number,
  status: "ABERTA" | "EM_ANDAMENTO" | "CONCLUIDA"
) {
  const ocorrencia = await prisma.ocorrencia.findUnique({
    where: {
      id,
    },
  });

  if (!ocorrencia) {
    throw new Error("Ocorrência não encontrada");
  }

  const statusPermitidos = [
    "ABERTA",
    "EM_ANDAMENTO",
    "CONCLUIDA",
  ];

  if (!statusPermitidos.includes(status)) {
    throw new Error("Status inválido");
  }

  return await prisma.ocorrencia.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
}

    

}