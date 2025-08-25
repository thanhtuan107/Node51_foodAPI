import 'dotenv/config'

export const DATABASE_URL = "mysql://root:1234@127.0.0.1:3307/db_cyber_community"; //he csdl://user:password@

// log tam trong luc dev de kiem tra co nap duoc env hay khong, khi len production se xoa di
console.log(DATABASE_URL); // Log the DATABASE_URL to console