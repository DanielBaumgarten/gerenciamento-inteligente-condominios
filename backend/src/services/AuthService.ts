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

  // CADASTRO DE MORADORES
  async register(data: RegisterData) {

    const usuarioExistente = await prisma.morador.findUnique({
      where: {
        email: data.email,
      },
    });

    const sindicoExistente = await prisma.sindico.findUnique({
      where: {
        email: data.email,
      },
    });

    if (usuarioExistente || sindicoExistente) {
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

  // LOGIN DE MORADOR OU SÍNDICO
  async login(email: string, senha: string) {

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET não configurado");
    }

    // Primeiro procura na tabela Morador
    const morador = await prisma.morador.findUnique({
      where: {
        email,
      },
    });

    if (morador) {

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
          perfil: "MORADOR",
        },
        jwtSecret,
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
          perfil: "MORADOR",
        },
      };
    }

    // Se não encontrou morador, procura síndico
    const sindico = await prisma.sindico.findUnique({
      where: {
        email,
      },
    });

    if (!sindico) {
      throw new Error("Email ou senha inválidos");
    }

    const senhaValida = await bcrypt.compare(
      senha,
      sindico.senha
    );

    if (!senhaValida) {
      throw new Error("Email ou senha inválidos");
    }

    const token = jwt.sign(
      {
        id: sindico.id,
        email: sindico.email,
        perfil: "SINDICO",
      },
      jwtSecret,
      {
        expiresIn: "1d",
      }
    );

    return {
      token,
      usuario: {
        id: sindico.id,
        nome: sindico.nome,
        email: sindico.email,
        perfil: "SINDICO",
      },
    };
  }
}