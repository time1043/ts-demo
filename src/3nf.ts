import { eq } from 'drizzle-orm'

import { db } from './db/db'
import { citiesTable, userPhonesTable, usersTable } from './db/schema'

// The same information is stored multiple times 🙅

// To avoid the data inconsistency problem
// Manually: human
// Automatic: db

/**
 * update the postal code of Xiamen
 */
export async function exampleUpdateCityPostalCode() {
  await db.update(citiesTable).set({ postalCode: '361001' }).where(eq(citiesTable.city, 'Xiamen')) // 1 row ✅
}

/**
 * insert a city without any users
 */
export async function exampleInsertCityWithoutUser() {
  // no placeholder user needed ✅
  await db.insert(citiesTable).values({
    id: 'c003',
    city: 'Quanzhou',
    postalCode: '362000',
  })
}

/**
 * delete the only user in Fuzhou
 */
export async function exampleDeleteUser() {
  // Fuzhou and its postal code remain ✅
  await db.delete(userPhonesTable).where(eq(userPhonesTable.userId, '004'))
  await db.delete(usersTable).where(eq(usersTable.id, '004'))
}
