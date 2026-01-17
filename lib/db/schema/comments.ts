import { pgTable } from 'drizzle-orm/pg-core'
import { user } from './auth'
import { posts } from './posts'

export const comments = pgTable('comments', t => ({
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  postId: t.integer().references(() => posts.id),
  userId: t.text().references(() => user.id),
  content: t.text().notNull(),
  createdAt: t.timestamp().notNull().defaultNow(),
  updatedAt: t.timestamp().notNull().defaultNow().$onUpdate(() => new Date()),
}))
