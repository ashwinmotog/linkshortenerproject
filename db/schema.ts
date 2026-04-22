import { pgTable, serial, varchar, text, timestamp, uniqueIndex } from 'drizzle-orm/pg-core';

export const shortened_links = pgTable(
  'shortened_links',
  {
    id: serial('id').primaryKey(),
    userId: varchar('user_id').notNull(),
    url: text('url').notNull(),
    shortCode: varchar('short_code', { length: 20 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    shortCodeUniqueIndex: uniqueIndex('short_code_unique_idx').on(table.shortCode),
  })
);

export type Link = typeof shortened_links.$inferSelect;
export type NewLink = typeof shortened_links.$inferInsert;
