import { prisma } from "../config/prisma";
import { cloudinary } from "../config/cloudinary";
import { Readable } from "stream";

export class FotoOcorrenciaService {
  async uploadFotos(
    ocorrenciaId: number,
    moradorId: number,
    arquivos: Express.Multer.File[]
  ) {
    if (!Number.isSafeInteger(ocorrenciaId) || ocorrenciaId <= 0) {
      throw new Error("ID da ocorrência inválido");
    }

    if (!arquivos || arquivos.length === 0) {
      throw new Error("Nenhuma imagem enviada");
    }

    if (arquivos.length > 2) {
      throw new Error("Máximo de duas imagens por envio");
    }

    // Verificar se a ocorrência existe
    const ocorrencia = await prisma.ocorrencia.findUnique({
      where: {
        id: ocorrenciaId,
      },
      include: {
        fotos: true,
      },
    });

    if (!ocorrencia) {
      throw new Error("Ocorrência não encontrada");
    }

    // Verificar se a ocorrência pertence ao morador
    if (ocorrencia.moradorId !== moradorId) {
      throw new Error("Acesso negado");
    }

    // Limite total de duas fotos
    if (ocorrencia.fotos.length + arquivos.length > 2) {
      throw new Error(
        "Esta ocorrência permite no máximo duas fotos"
      );
    }

    const fotosCriadas = [];

    for (const arquivo of arquivos) {
      // Enviar imagem para Cloudinary
      const resultado = await new Promise<{
        secure_url: string;
      }>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "gestao-condominios/ocorrencias",
            resource_type: "image",
          },
          (error, result) => {
            if (error || !result) {
              reject(error || new Error("Erro no upload"));
              return;
            }

            resolve({
              secure_url: result.secure_url,
            });
          }
        );

        Readable.from(arquivo.buffer).pipe(uploadStream);
      });

      // Salvar URL no PostgreSQL
      const foto = await prisma.fotoOcorrencia.create({
        data: {
          url: resultado.secure_url,
          ocorrenciaId,
        },
      });

      fotosCriadas.push(foto);
    }

    return fotosCriadas;
  }
}