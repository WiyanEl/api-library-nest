import { prisma } from "../../lib/prisma";

export default async function seedMembers() {
  await prisma.member.createMany({
    data: [
      { code: "M001", name: "Angga" },
      { code: "M002", name: "Ferry" },
      { code: "M003", name: "Putri" }
    ]
  })
}