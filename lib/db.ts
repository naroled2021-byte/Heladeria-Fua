import { PrismaClient } from "@prisma/client";
import { assertNotLaReinaDatabase } from "./db-guard";

assertNotLaReinaDatabase();

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
