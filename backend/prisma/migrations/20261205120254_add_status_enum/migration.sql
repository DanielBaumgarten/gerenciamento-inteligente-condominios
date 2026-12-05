/*
  Warnings:

  - The `status` column on the `Ocorrencia` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "StatusOcorrencia" AS ENUM ('ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA');

-- AlterTable
ALTER TABLE "Ocorrencia" DROP COLUMN "status",
ADD COLUMN     "status" "StatusOcorrencia" NOT NULL DEFAULT 'ABERTA';
