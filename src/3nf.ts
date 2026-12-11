import { eq } from 'drizzle-orm'

import { db } from './db/db'
import { usersTable } from './db/schema'

// The same information is stored multiple times 🙅

// To avoid the data inconsistency problem
// Manually: human
// Automatic: db

/**
 * update the postal code of Xiamen
 */
export async function exampleUpdateCityPostalCode() {
  await db.update(usersTable).set({ postalCode: '361001' }).where(eq(usersTable.city, 'Xiamen')) // 4 rows 🙅

  // // Maybe update anomaly: updating only one user causes inconsistent postal codes
  // await db.update(usersTable).set({ postalCode: '361001' }).where(eq(usersTable.id, '001'))
}

/**
 * insert a city without any users
 */
export async function exampleInsertCityWithoutUser() {
  await db.insert(usersTable).values({
    id: '006',
    name: '', // invalid placeholder 🙅
    city: 'Quanzhou',
    postalCode: '362000',
  })
}

/**
 * delete the only user in Fuzhou
 */
export async function exampleDeleteUser() {
  // deleting the last user also loses the city's postal code information 🙅
  await db.delete(usersTable).where(eq(usersTable.id, '004'))
}
