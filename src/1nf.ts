import { eq, like } from 'drizzle-orm'

import { db } from './db/db'
import { usersTable } from './db/schema'

/**
 * query users who have the phone 139xxx
 */
export async function exampleQueryUsersByPhone() {
  // like: can't match a single phone exactly, only the whole string 🙅
  // correctness: '%139xxx%' also matches 2139xxx
  // performance: B-Tree indexes cannot be used, only full table scans are available
  // relation: no clean equi-JOIN or foreign key on a single phone
  const result = await db.select().from(usersTable).where(like(usersTable.phones, '%139xxx%'))

  console.log(result)
}

/**
 * change Alex's phone from 139xxx to 139999
 */
export async function exampleUpdateUserPhone() {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, '001'))
  if (!user) throw new Error('user not found')

  // trouble: js code, instead of db level 🙅
  // can't target one phone; must rewrite the whole list
  const newPhones = user.phones
    .split(',')
    .map((p) => (p.trim() === '139xxx' ? '139999' : p.trim()))
    .join(', ')
  console.log(newPhones)

  // lost update: a concurrent write between SELECT and UPDATE gets overwritten 🙅
  await db.update(usersTable).set({ phones: newPhones }).where(eq(usersTable.id, user.id))
}

/**
 * remove 138xxx from Alex's phones
 */
export async function exampleDeleteUserPhone() {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, '001'))
  if (!user) throw new Error('user not found')

  // trouble 🙅
  const newPhones = user.phones
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p !== '138xxx')
    .join(', ')

  // lost update 🙅
  await db
    .update(usersTable) // not delete 🙅
    .set({ phones: newPhones })
    .where(eq(usersTable.id, user.id))
}
