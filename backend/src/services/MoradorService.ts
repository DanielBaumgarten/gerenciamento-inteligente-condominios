import { prisma } from "../config/prisma";
import bcrypt from "bcrypt";

interface CreateMoradorData {
  nome: string;
  email: string;
  senha: string;
  apartamento: string;
}

interface UpdateMoradorData {
  nome?: string;
  email?: string;
  apartamento?: string;
}

export class MoradorService {

  // CADASTRAR MORADOR
  async create(data: CreateMoradorData) {
    if (
      !data ||
      typeof data.nome !== "string" ||
      typeof data.email !== "string" ||
      typeof data.senha !== "string" ||
      typeof data.apartamento !== "string" ||
      !data.nome.trim() ||
      !data.email.trim() ||
      !data.apartamento.trim() ||
      data.senha.length < 8
    ) {
      throw new Error("Dados inválidos. Informe nome, email, apartamento e senha com pelo menos 8 caracteres");
    }

    const email = data.email.trim().toLowerCase();

    const moradorExistente = await prisma.morador.findUnique({
      where: { email },
    });

    const sindicoExistente = await prisma.sindico.findUnique({
      where: { email },
    });

    if (moradorExistente || sindicoExistente) {
      throw new Error("Email já cadastrado");
    }

    const senhaHash = await bcrypt.hash(data.senha, 10);

    return prisma.morador.create({
      data: {
        nome: data.nome.trim(),
        email,
        senha: senhaHash,
        apartamento: data.apartamento.trim(),
      },
      select: {
        id: true,
        nome: true,
        email: true,
        apartamento: true,
        createdAt: true,
      },
    });
  }

  // LISTAR MORADORES
  async findAll() {
    return prisma.morador.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        apartamento: true,
        createdAt: true,
      },
      orderBy: {
        nome: "asc",
      },
    });
  }

  // BUSCAR MORADOR POR ID
  async findById(id: number) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    const morador = await prisma.morador.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        apartamento: true,
        createdAt: true,
      },
    });

    if (!morador) {
      throw new Error("Morador não encontrado");
    }

    return morador;
  }

  // ATUALIZAR MORADOR
  async update(id: number, data: UpdateMoradorData) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data)
    ) {
      throw new Error("Dados inválidos");
    }

    const atualizacao: UpdateMoradorData = {};

    for (const campo of ["nome", "email", "apartamento"] as const) {
      const valor = data[campo];

      if (valor !== undefined) {
        if (typeof valor !== "string" || !valor.trim()) {
          throw new Error(`${campo} inválido`);
        }

        atualizacao[campo] = valor.trim();
      }
    }

    if (Object.keys(atualizacao).length === 0) {
      throw new Error("Informe pelo menos um campo para atualizar");
    }

    if (atualizacao.email) {
      atualizacao.email = atualizacao.email.toLowerCase();

      const [outroMorador, sindico] = await Promise.all([
        prisma.morador.findUnique({
          where: { email: atualizacao.email },
        }),
        prisma.sindico.findUnique({
          where: { email: atualizacao.email },
        }),
      ]);

      if (
        (outroMorador && outroMorador.id !== id) ||
        sindico
      ) {
        throw new Error("Email já cadastrado");
      }
    }

    await this.findById(id);

    return prisma.morador.update({
      where: { id },
      data: atualizacao,
      select: {
        id: true,
        nome: true,
        email: true,
        apartamento: true,
        updatedAt: true,
      },
    });
  }

  async alterarMinhaSenha(
  moradorId: number,
  senhaAtual: string,
  novaSenha: string,
  confirmarSenha: string
) {
  if (
    typeof senhaAtual !== "string" ||
    typeof novaSenha !== "string" ||
    typeof confirmarSenha !== "string"
  ) {
    throw new Error("Preencha todos os campos de senha");
  }

  if (!senhaAtual || !novaSenha || !confirmarSenha) {
    throw new Error("Preencha todos os campos de senha");
  }

  if (novaSenha.length < 8) {
    throw new Error(
      "A nova senha deve ter pelo menos 8 caracteres"
    );
  }

  if (novaSenha !== confirmarSenha) {
    throw new Error("As novas senhas não coincidem");
  }

  if (senhaAtual === novaSenha) {
    throw new Error(
      "A nova senha deve ser diferente da senha atual"
    );
  }

  const morador = await prisma.morador.findUnique({
    where: {
      id: moradorId,
    },
  });

  if (!morador) {
    throw new Error("Morador não encontrado");
  }

  const senhaValida = await bcrypt.compare(
    senhaAtual,
    morador.senha
  );

  if (!senhaValida) {
    throw new Error("Senha atual incorreta");
  }

  const novaSenhaHash = await bcrypt.hash(novaSenha, 12);

  await prisma.morador.update({
    where: {
      id: moradorId,
    },
    data: {
      senha: novaSenhaHash,
    },
  });

  return {
    message: "Senha alterada com sucesso",
  };
}
  // EXCLUIR MORADOR
  async delete(id: number) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("ID inválido");
    }

    await this.findById(id);

    const ocorrencias = await prisma.ocorrencia.count({
      where: { moradorId: id },
    });

    if (ocorrencias > 0) {
      throw new Error(
        "Não é possível excluir um morador que possui ocorrências cadastradas"
      );
    }

    await prisma.morador.delete({
      where: { id },
    });

    return {
      message: "Morador excluído com sucesso",
    };
  }
}