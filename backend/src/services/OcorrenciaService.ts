import { prisma } from "../config/prisma";

interface CreateOcorrenciaData {
  titulo: string;
  descricao: string;
  moradorId: number;
}

type Perfil = "MORADOR" | "SINDICO";

type StatusOcorrencia =
  | "ABERTA"
  | "EM_ANDAMENTO"
  | "CONCLUIDA";

export class OcorrenciaService {

  // CRIAR OCORRÊNCIA
  async create(data: CreateOcorrenciaData) {
    if (
      typeof data.titulo !== "string" ||
      typeof data.descricao !== "string" ||
      !data.titulo.trim() ||
      !data.descricao.trim()
    ) {
      throw new Error("Título e descrição são obrigatórios");
    }

    return await prisma.ocorrencia.create({
      data: {
        titulo: data.titulo.trim(),
        descricao: data.descricao.trim(),
        moradorId: data.moradorId,
      },
    });
  }

  // LISTAR OCORRÊNCIAS
  async findAll(userId: number, perfil: Perfil) {

    return await prisma.ocorrencia.findMany({
      where:
        perfil === "MORADOR"
          ? { moradorId: userId }
          : {},

      include: {
        morador: {
          select: {
            id: true,
            nome: true,
            email: true,
            apartamento: true,
          },
        },
        fotos: true,
      },

      orderBy: {
        criadaEm: "desc",
      },
    });
  }

  // BUSCAR OCORRÊNCIA POR ID
  async findById(
    id: number,
    userId: number,
    perfil: Perfil
  ) {

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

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
        fotos: true,
      },
    });

    if (!ocorrencia) {
      throw new Error("Ocorrência não encontrada");
    }

    // Impede que um morador consulte ocorrências de outros moradores
    if (
      perfil === "MORADOR" &&
      ocorrencia.moradorId !== userId
    ) {
      throw new Error("Acesso negado");
    }

    return ocorrencia;
  }

  // ATUALIZAR STATUS
  async updateStatus(
    id: number,
    status: StatusOcorrencia
  ) {

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    const statusPermitidos = [
      "ABERTA",
      "EM_ANDAMENTO",
      "CONCLUIDA",
    ];

    if (!statusPermitidos.includes(status)) {
      throw new Error("Status inválido");
    }

    const ocorrencia = await prisma.ocorrencia.findUnique({
      where: {
        id,
      },
    });

    if (!ocorrencia) {
      throw new Error("Ocorrência não encontrada");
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