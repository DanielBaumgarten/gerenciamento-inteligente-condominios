import { prisma } from "../config/prisma";

export class DashboardService {
  async getIndicators() {
    const totalOcorrencias =
      await prisma.ocorrencia.count();

    const abertas =
      await prisma.ocorrencia.count({
        where: {
          status: "ABERTA",
        },
      });

    const emAndamento =
      await prisma.ocorrencia.count({
        where: {
          status: "EM_ANDAMENTO",
        },
      });

    const concluidas =
      await prisma.ocorrencia.count({
        where: {
          status: "CONCLUIDA",
        },
      });

    const moradores =
      await prisma.morador.count();

    return {
      totalOcorrencias,
      abertas,
      emAndamento,
      concluidas,
      moradores,
    };
  }
}