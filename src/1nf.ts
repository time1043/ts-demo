import { and, eq, inArray } from 'drizzle-orm'

import { db } from './db/db'
import { userPhonesTable, usersTable } from './db/schema'

/**
 * query users who have the phone 139xxx
 */
export async function exampleQueryUsersByPhone() {
  // exact matching ✅
  // performance: B-Tree indexes
  // subsequent operation: JOIN
  const result = await db
    .select()
    .from(usersTable)
    .innerJoin(userPhonesTable, eq(usersTable.id, userPhonesTable.userId))
    .where(eq(userPhonesTable.phone, '139xxx'))

  console.log(result)
}

/**
 * change Alex's phone from 139xxx to 139999
 */
export async function exampleUpdateUserPhone() {
  const userIds = db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.id, '001'))

  // atomicity ✅
  // single SQL
  await db
    .update(userPhonesTable)
    .set({ phone: '139999' })
    .where(and(inArray(userPhonesTable.userId, userIds), eq(userPhonesTable.phone, '139xxx')))
}

/**
 * remove 138xxx from Alex's phones
 */
export async function exampleDeleteUserPhone() {
  const userIds = db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.id, '001'))

  // atomicity ✅
  // single SQL
  await db
    .delete(userPhonesTable)
    .where(and(inArray(userPhonesTable.userId, userIds), eq(userPhonesTable.phone, '138xxx')))
}
