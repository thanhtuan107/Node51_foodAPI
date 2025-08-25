import { PrismaClient } from "../../../generated/prisma";

const prisma = new PrismaClient()

try {
    await prisma.$executeRaw`SELECT 1+1 AS result`; // Test the connection
    console.log("Prisma: \t Connection succesfully") // Test the connection
}catch(error){
    console.error("Kết nối tới Prisma thất bại", error);
}

export default prisma;