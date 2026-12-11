import { reset } from 'drizzle-seed'

import { db } from './db'
import { userPhonesTable, usersTable } from './schema'

async function main() {
  await reset(db, { usersTable, userPhonesTable })

  await db.insert(usersTable).values([
    { id: '001', name: 'Alex', city: 'Xiamen', postalCode: '361000' },
    { id: '002', name: 'David', city: 'Xiamen', postalCode: '361000' },
    { id: '003', name: 'Emma', city: 'Xiamen', postalCode: '361000' },
    { id: '004', name: 'John', city: 'Fuzhou', postalCode: '350000' },
    { id: '005', name: 'Sarah', city: 'Xiamen', postalCode: '361000' },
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
