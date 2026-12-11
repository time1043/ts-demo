import { index, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'

/**
cities_table          users_table              user_phones_table
    id (PK)  ◄──────  city_id (FK)
                      id (PK)      ◄─────────  user_id (FK)
******************************************************************
cities : users = 1 : n
users : user_phones = 1 : n
 */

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
      .references(() => usersTable.id, { onDelete: 'cascade' }),
    phone: text('phone').notNull(), // 138xxx; 139xxx
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.phone] }),
    index('user_phones_phone_idx').on(table.phone),
  ],
)
