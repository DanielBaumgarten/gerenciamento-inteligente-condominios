import bcrypt from "bcrypt";
import { prisma } from "../config/prisma";

interface RegisterData {
  nome: string;
  email: string;
  senha: string;
  apartamento: string;
}

export class AuthService {
  async register(data: RegisterData) {
    const usuarioExistente = await prisma.morador.findUnique({
      where: {
        email: data.email,
      },
    });

    if (usuarioExistente) {
      throw new Error("Email já cadastrado");
    }

    const senhaHash = await bcrypt.hash(data.senha, 10);

    const morador = await prisma.morador.create({
      data: {
        nome: data.nome,
        email: data.email,
        senha: senhaHash,
        apartamento: data.apartamento,
      },
    });

    return morador;
  }
}