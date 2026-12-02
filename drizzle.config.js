import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD } = process.env;

export default defineConfig({
    schema: "./backend/db/schema.js",
    out: "./backend/db/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`,
    },
});