import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const nome = process.env.SINDICO_NOME;
  const email = process.env.SINDICO_EMAIL;
  const senha = process.env.SINDICO_SENHA;

  if (!nome || !email || !senha) {
    throw new Error(
      "Configure SINDICO_NOME, SINDICO_EMAIL e SINDICO_SENHA no .env"
    );
  }

  if (senha.length < 12) {
    throw new Error("A senha deve ter pelo menos 12 caracteres");
  }

  const sindicoExistente = await prisma.sindico.findUnique({
    where: { email },
  });

  if (sindicoExistente) {
    console.log("Síndico já cadastrado.");
    return;
  }

  const senhaHash = await bcrypt.hash(senha, 12);

  const sindico = await prisma.sindico.create({
    data: {
      nome,
      email,
      senha: senhaHash,
    },
    select: {
      id: true,
      nome: true,
      email: true,
    },
  });

  console.log("Síndico cadastrado com sucesso!");
  console.log(sindico);
}

main()
  .catch((error) => {
    console.error("Erro ao cadastrar síndico:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });