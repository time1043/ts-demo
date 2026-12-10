import { and, eq } from 'drizzle-orm'

import { db } from './db/db'
import { usersTable } from './db/schema'

/**
 * query users who have the phone 139xxx
 */
export async function exampleQueryUsersByPhone() {
  // exact matching ✅
  // performance: B-Tree indexes - O(logN + K)
  const result = await db.select().from(usersTable).where(eq(usersTable.phone, '139xxx'))

  console.log(result)
}

/**
 * change Alex's phone from 139xxx to 139999
 */
export async function exampleUpdateUserPhone() {
  // atomicity ✅
  await db
    .update(usersTable)
    .set({ phone: '139999' })
    .where(and(eq(usersTable.id, '001'), eq(usersTable.phone, '139xxx')))
}

/**
 * remove 138xxx from Alex's phones
 */
export async function exampleDeleteUserPhone() {
  // atomicity ✅
  await db.delete(usersTable).where(and(eq(usersTable.id, '001'), eq(usersTable.phone, '138xxx')))
}
