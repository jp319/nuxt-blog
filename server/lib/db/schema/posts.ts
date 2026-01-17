import { pgTable } from 'drizzle-orm/pg-core'

export const posts = pgTable('posts', t => ({
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  slug: t.varchar().notNull().unique(),
  title: t.varchar().notNull(),
  content: t.text().notNull(),
  createdAt: t.timestamp().notNull().defaultNow(),
  updatedAt: t.timestamp().notNull().defaultNow().$onUpdate(() => new Date()),
}))
