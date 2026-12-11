import { reset } from 'drizzle-seed'

import { db } from './db'
import { userPhonesTable, usersTable } from './schema'

async function main() {
  await reset(db, { usersTable, userPhonesTable })

  await db.insert(usersTable).values([
    { id: '001', name: 'Alex' },
    { id: '002', name: 'David' },
    { id: '003', name: 'Emma' },
    { id: '004', name: 'John' },
    { id: '005', name: 'Sarah' },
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
