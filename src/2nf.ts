import { and, eq } from 'drizzle-orm'

import { db } from './db/db'
import { usersTable } from './db/schema'

// The same information is stored multiple times 🙅

// To avoid the data inconsistency problem
// Manually: human
// Automatic: db

/**
 * update Alex's name to Alexander
 */
export async function exampleUpdateUserName() {
  // await db.update(usersTable).set({ name: 'Alexander' }).where(eq(usersTable.name, 'Alex')) // ❌
  await db.update(usersTable).set({ name: 'Alexander' }).where(eq(usersTable.id, '001')) // 2 rows 🙅

  // // Maybe update anomaly
  // await db
  //   .update(usersTable)
  //   .set({ name: 'Alexander' })
  //   .where(and(eq(usersTable.id, '001'), eq(usersTable.phone, '138xxx')))
}

/**
 * add a new phone number to an existing user
 */
export async function exampleInsertPhoneForExistUser() {
  // must duplicate user's name when inserting a new phone 🙅
  await db.insert(usersTable).values({ id: '002', name: 'David', phone: '153xxx' })
}

/**
 * insert a new user without a phone number
 */
export async function exampleInsertUserWithoutPhone() {
  // phone cannot be null (pk) 🙅
  await db.insert(usersTable).values({
    id: '101',
    name: 'Tom',
    phone: '', // empty string is allowed by SQLite, but is not a valid phone number 🙅
  })
}

/**
 * delete Emma's only phone number
 */
export async function exampleDeletePhone() {
  // Emma has only one phone
  // deleting her phone also deletes her name 🙅
  await db.delete(usersTable).where(and(eq(usersTable.id, '003'), eq(usersTable.phone, '186xxx')))
}
