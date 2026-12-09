import { Request, Response } from "express";
import { DashboardService } from "../services/DashboardService";

export class DashboardController {
  async index(req: Request, res: Response) {
    try {
      const dashboardService =
        new DashboardService();

      const indicadores =
        await dashboardService.getIndicators();

      return res.status(200).json(indicadores);

    } catch (error) {
      return res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Erro interno",
      });
    }
  }
}