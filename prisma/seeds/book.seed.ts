import { prisma } from "../../lib/prisma";

export default async function seedBooks() {
  await prisma.book.createMany({
    data: [
      { code: 'JK-45', title: 'Harry Potter', author: 'J.K Rowling', stock: 10 },
      { code: 'SHR-1', title: 'A Study in Scarlet', author: 'Arthur Conan Doyle', stock: 10 },
      { code: 'TW-11', title: 'Twilight', author: 'Stephenie Meyer', stock: 10 },
      { code: 'HOB-83', title: 'The Hobbit, or There and Back Again', author: 'J.R.R. Tolkien', stock: 10 },
      { code: 'NRN-7', title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis', stock: 10 },
    ]
  })
}