import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../db/schema.js";

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD } = process.env;

const connectionString =
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}` +
    `?sslmode=require&channel_binding=require`;

// Cliente SQL directo (lo sigue usando server.js para initDB)
export const sql = neon(connectionString);

// Cliente Drizzle que usan los controladores
export const db = drizzle(sql, { schema });