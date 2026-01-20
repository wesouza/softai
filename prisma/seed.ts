import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...");

  // USER
  const email = "016digital@gmail.com";
  const passwordHash = await bcrypt.hash("password", 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name: "Wellington Souza",
      password: passwordHash,
      active: true,
    },
    create: {
      name: "Wellington Souza",
      email,
      password: passwordHash,
      active: true,
    },
  });

  // NETWORK (find/create)
  const networkName = "Softui AI";

  let network = await prisma.network.findFirst({
    where: { name: networkName },
  });

  if (!network) {
    network = await prisma.network.create({
      data: {
        name: networkName,
        logo: null,
        brandTone: "profissional, direto, consultivo",
        brandVoice:
          "Use linguagem clara, objetiva, focada em resultado. Nunca prometa ganhos irreais.",
        active: true,
      },
    });
  }

  // COMPANY (id estável)
  const companyId = `${network.id}-default-company`;

  const company = await prisma.company.upsert({
    where: { id: companyId },
    update: {},
    create: {
      id: companyId,
      name: "Softui AI • Unidade Matriz",
      city: "Ribeirão Preto",
      state: "SP",
      address: "Av. Exemplo, 123",
      whatsapp: "16999999999",
      email: "contato@softui.ai",
      networkId: network.id,
      active: true,
    },
  });

  // MEMBERSHIP
  await prisma.membership.upsert({
    where: {
      userId_networkId_companyId: {
        userId: user.id,
        networkId: network.id,
        companyId: company.id,
      },
    },
    update: { role: "ADMIN_NETWORK", active: true },
    create: {
      userId: user.id,
      networkId: network.id,
      companyId: company.id,
      role: "ADMIN_NETWORK",
      active: true,
    },
  });

  // KNOWLEDGE
  await prisma.knowledgeItem.createMany({
    data: [
      {
        networkId: network.id,
        title: "Tom de voz da marca",
        type: "POLICY",
        content:
          "A marca deve sempre se comunicar de forma profissional, simples e focada em resultados reais.",
        isActive: true,
      },
      {
        networkId: network.id,
        title: "Atendimento padrão",
        type: "TRAINING",
        content:
          "Sempre responda em até 5 minutos, use linguagem educada e evite jargões técnicos.",
        isActive: true,
      },
    ],
    skipDuplicates: true,
  });

  // CHAT SESSION INICIAL (connect para não depender de networkId field)
  // CHAT SESSION INICIAL (opcional)
  await prisma.chatSession.create({
    data: {
      userId: user.id,
      networkId: network.id,
      companyId: company.id,
      title: "Primeira conversa",
      messages: {
        create: [
          {
            role: "SYSTEM",
            content:
              "Você é o assistente oficial da franqueadora Softui AI. Siga sempre os padrões da marca.",
            networkId: network.id,
            companyId: company.id,
            userId: null,
          },
          {
            role: "ASSISTANT",
            content:
              "Olá! 👋 Posso te ajudar a criar conteúdos, responder clientes ou tirar dúvidas sobre a operação da sua unidade.",
            networkId: network.id,
            companyId: company.id,
            userId: null,
          },
        ],
      },
    },
  });

  console.log("✅ Seed finalizado com sucesso!");
  console.log("Usuário:", email);
  console.log("Senha:", "password");
  console.log("Network:", network.name);
  console.log("Company:", company.name);
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
