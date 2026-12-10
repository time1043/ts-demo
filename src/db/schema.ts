import { index, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const usersTable = sqliteTable(
  'users_table',
  {
    id: text('id').notNull(),
    name: text('name').notNull(),
    phone: text('phone').notNull(), // 138xxx; 139xxx
  },
  (table) => [
    primaryKey({ columns: [table.id, table.phone] }),
    index('users_phone_idx').on(table.phone),
  ],
)
