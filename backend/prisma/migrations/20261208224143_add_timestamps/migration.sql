/*
  Warnings:

  - Added the required column `atualizadoEm` to the `Comunicado` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Morador` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atualizadaEm` to the `Ocorrencia` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Sindico` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Comunicado" ADD COLUMN     "atualizadoEm" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Morador" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Ocorrencia" ADD COLUMN     "atualizadaEm" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Sindico" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;
