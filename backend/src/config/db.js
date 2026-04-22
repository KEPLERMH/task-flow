import pg from "pg";
import dotenv from "dotenv";

const { Pool } = pg;
dotenv.config();
const isProduction = process.env.NODE_ENV === "production";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isProduction
    ? { rejectUnauthorized: false }
    : false
});

pool.on("connect", () => console.log("Conected database"));
pool.on("error", () => console.log("Error database"));

export default pool;
