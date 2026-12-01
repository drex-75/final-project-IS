import { pgTable, serial, varchar, numeric, timestamp, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const products = pgTable("products", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    image: varchar("image", { length: 255 }).notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable(
    "users",
    {
        id: serial("id").primaryKey(),
        email: varchar("email", { length: 255 }).notNull().unique(),
        passwordHash: varchar("password_hash", { length: 255 }).notNull(),
        role: varchar("role", { length: 20 }).notNull().default("viewer"),
        createdAt: timestamp("created_at").defaultNow(),
    },
    (table) => [
        check("users_role_check", sql`${table.role} IN ('viewer', 'admin')`),
    ]
);