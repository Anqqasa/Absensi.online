const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const c = await prisma.course.findFirst();
  const u = await prisma.user.findFirst({where: {role: 'MAHASISWA'}});
  console.log(c.id);
  console.log(u.id);
}
main();
