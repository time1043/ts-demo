import { index, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const citiesTable = sqliteTable('cities_table', {
  id: text('id').primaryKey(),
  city: text('city').notNull(),
  postalCode: text('postal_code').notNull(),
})

export const usersTable = sqliteTable('users_table', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  cityId: text('city_id')
    .notNull()
    .references(() => citiesTable.id),
})

export const userPhonesTable = sqliteTable(
  'user_phones_table',
  {
    userId: text('user_id')
      .notNull()
      .references(() => usersTable.id),
    phone: text('phone').notNull(), // 138xxx; 139xxx
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.phone] }),
    index('user_phones_phone_idx').on(table.phone),
  ],
)
