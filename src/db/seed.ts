import { reset } from 'drizzle-seed'

import { db } from './db'
import { citiesTable, userPhonesTable, usersTable } from './schema'

async function main() {
  await reset(db, { citiesTable, usersTable, userPhonesTable })

  await db.insert(citiesTable).values([
    { id: 'c001', city: 'Xiamen', postalCode: '361000' },
    { id: 'c002', city: 'Fuzhou', postalCode: '350000' },
  ])

  await db.insert(usersTable).values([
    { id: '001', name: 'Alex', cityId: 'c001' },
    { id: '002', name: 'David', cityId: 'c001' },
    { id: '003', name: 'Emma', cityId: 'c001' },
    { id: '004', name: 'John', cityId: 'c002' },
    { id: '005', name: 'Sarah', cityId: 'c001' },
  ])

  await db.insert(userPhonesTable).values([
    { userId: '001', phone: '138xxx' },
    { userId: '001', phone: '139xxx' },

    { userId: '002', phone: '150xxx' },
    { userId: '002', phone: '151xxx' },
    { userId: '002', phone: '152xxx' },

    { userId: '003', phone: '186xxx' },

    { userId: '004', phone: '177xxx' },
    { userId: '004', phone: '188xxx' },

    { userId: '005', phone: '133xxx' },
    { userId: '005', phone: '134xxx' },
  ])
}

main()
