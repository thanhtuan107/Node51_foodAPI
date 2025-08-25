// import mysql from "mysql2/promise";
// import { DATABASE_URL } from '../constant/app.constant.js'; // Import the database URL from constants
// // Create the connection pool. The pool-specific settings are the defaults
// const pool = mysql.createPool({
//   uri: DATABASE_URL, //he csdl://user:password@

//   waitForConnections: true,
//   connectionLimit: 10,
//   maxIdle: 10, // max idle connections, the default value is the same as `connectionLimit`
//   idleTimeout: 60000, // idle connections timeout, in milliseconds, the default value 60000
//   queueLimit: 0,
//   enableKeepAlive: true,
//   keepAliveInitialDelay: 0,
// });


// try {
//     await pool.query('SELECT 1+1 AS result');
//     console.log("mysql2: \t Connection succesfully") // Test the connection
// }catch(error){
//     console.error("Kết nối tới MySQL thất bại", error);
// }

// export default pool;