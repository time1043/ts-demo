import { reset } from 'drizzle-seed'

import { db } from './db'
import { usersTable } from './schema'

async function main() {
  await reset(db, { usersTable })

  await db.insert(usersTable).values([
    { id: '001', name: 'Alex', phones: '138xxx, 139xxx' },
    { id: '002', name: 'David', phones: '150xxx, 151xxx, 152xxx' },
    { id: '003', name: 'Emma', phones: '186xxx' },
    { id: '004', name: 'John', phones: '177xxx, 188xxx' },
    { id: '005', name: 'Sarah', phones: '133xxx, 134xxx' },
  ])
}

main()
