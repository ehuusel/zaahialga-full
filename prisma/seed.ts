import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const op = await prisma.operator.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Operator A", phone: "99990000", payScheme: "per_order", payPerOrder: 2000 },
  });
  const courier = await prisma.courier.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Courier A", phone: "88880000", basePerDelivery: 3000, bonusPerSuccess: 500 },
  });
  const product = await prisma.product.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Sample Product", price: 25000, cost: 15000, sku: "SP-1" },
  });
  const campaign = await prisma.boostCampaign.upsert({
    where: { id: 1 },
    update: {},
    create: { productId: product.id, dailyBudgetUsdCents: 500, expectedCpaUsdCents: 100, status: "active" },
  });
  await prisma.boostSpendLog.upsert({
    where: { campaignId_date: { campaignId: campaign.id, date: new Date(new Date().toDateString()) } },
    update: { spendUsdCents: 500 },
    create: { campaignId: campaign.id, date: new Date(new Date().toDateString()), spendUsdCents: 500 }
  });
  console.log({ op, courier, product, campaign });
}

main().finally(async () => prisma.$disconnect());
