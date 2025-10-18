import mongoose from "mongoose";
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

export const sql = new Pool({
  user: process.env.PG_USER,
  password: process.env.PG_PASS,
  host: process.env.PG_HOST,
  port: process.env.PG_PORT,
  database: process.env.PG_DB,
});     

/*export const connectDatabases = async () => {
  try {
    await sql.connect();
    console.log("✅ PostgreSQL connected successfully");

    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected successfully", mongoose.connection.name);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};
*/

export const connectDatabases = async () => {
  try {
    await sql.connect();
    console.log("✅ PostgreSQL connected successfully");

    console.log("🔍 MONGO_URL =", process.env.MONGO_URL);

    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected successfully:", mongoose.connection.name);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};
