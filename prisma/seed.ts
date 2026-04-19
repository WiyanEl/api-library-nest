import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { prisma } from '../lib/prisma'
import seedBooks from './seeds/book.seed'
import seedMembers from './seeds/member.seed'

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

async function main() {
  await prisma.borrowing.deleteMany()
  await prisma.member.deleteMany()
  await prisma.book.deleteMany()

  await seedMembers()
  await seedBooks()
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
    console.log('Data Seed Berhasil Disimpan')
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });