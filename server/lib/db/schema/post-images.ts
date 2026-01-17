import { pgTable } from 'drizzle-orm/pg-core'
import { posts } from './posts'

export const postImages = pgTable('postImages', t => ({
  id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
  postId: t.integer().notNull().references(() => posts.id),
  imageUrl: t.varchar().notNull(),
  createdAt: t.timestamp().notNull().defaultNow(),
  updatedAt: t.timestamp().notNull().defaultNow().$onUpdate(() => new Date()),
}))
