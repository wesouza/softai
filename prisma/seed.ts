import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "016digital@gmail.com";
  const passwordHash = await bcrypt.hash("password", 10);

  await prisma.user.upsert({
    where: { email },
    update: {
      name: "Wellington Souza",
      password: passwordHash, // ✅ força reset da senha
    },
    create: {
      name: "Wellington Souza",
      email,
      password: passwordHash,
    },
  });

  console.log("Seed OK: usuário criado/atualizado.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
