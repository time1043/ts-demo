import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const usersTable = sqliteTable('users_table', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phones: text('phones').notNull(), // 138xxx, 139xxx
})
