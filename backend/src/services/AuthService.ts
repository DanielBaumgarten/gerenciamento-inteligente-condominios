import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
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
      select: {
      id: true,
      nome: true,
      email: true,
      apartamento: true,
      createdAt: true,
    },
  });

    return morador;
  }

  async login(email: string, senha: string) {
    const morador = await prisma.morador.findUnique({
      where: {
        email,
      },
    });

    if (!morador) {
      throw new Error("Email ou senha inválidos");
    }

    const senhaValida = await bcrypt.compare(
      senha,
      morador.senha
    );

    if (!senhaValida) {
      throw new Error("Email ou senha inválidos");
    }

    const token = jwt.sign(
      {
        id: morador.id,
        email: morador.email,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "1d",
      }
    );

    return {
      token,
      usuario: {
        id: morador.id,
        nome: morador.nome,
        email: morador.email,
        apartamento: morador.apartamento,
      },
    };
  }
}