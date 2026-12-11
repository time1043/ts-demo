import { and, eq } from 'drizzle-orm'

import { db } from './db/db'
import { userPhonesTable, usersTable } from './db/schema'

// The same information is stored multiple times 🙅

// To avoid the data inconsistency problem
// Manually: human
// Automatic: db

/**
 * update Alex's name to Alexander
 */
export async function exampleUpdateUserName() {
  // await db.update(usersTable).set({ name: 'Alexander' }).where(eq(usersTable.name, 'Alex')) // ❌
  await db.update(usersTable).set({ name: 'Alexander' }).where(eq(usersTable.id, '001')) // 1 row ✅
}

/**
 * add a new phone number to an existing user
 */
export async function exampleInsertPhoneForExistUser() {
  // ✅
  await db.insert(userPhonesTable).values({ userId: '002', phone: '153xxx' })
}

/**
 * insert a new user without a phone number
 */
export async function exampleInsertUserWithoutPhone() {
  // phone can be null ✅
  await db.insert(usersTable).values({
    id: '101',
    name: 'Tom',
  })
}

/**
 * delete Emma's only phone number
 */
export async function exampleDeletePhone() {
  // ✅
  await db
    .delete(userPhonesTable)
    .where(and(eq(userPhonesTable.userId, '003'), eq(userPhonesTable.phone, '186xxx')))
}
