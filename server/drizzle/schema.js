
import { pgTable, timestamp, text, serial, varchar } from 'drizzle-orm/pg-core';

const userSchema = pgTable('userSchema', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 30 }).notNull(),
    email: varchar('email', { length: 30 }).notNull().unique(),
    phone: varchar('phone', { length: 15 }).notNull().unique(),
    text: text().notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});





export default userSchema;



