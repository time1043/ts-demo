import { reset } from 'drizzle-seed'
import { db } from './db'
import { usersTable } from './schema'

async function main() {
  await reset(db, { usersTable })

  await db.insert(usersTable).values([
    { id: '001', name: 'Alex', phone: '138xxx' },
    { id: '001', name: 'Alex', phone: '139xxx' },

    { id: '002', name: 'David', phone: '150xxx' },
    { id: '002', name: 'David', phone: '151xxx' },
    { id: '002', name: 'David', phone: '152xxx' },

    { id: '003', name: 'Emma', phone: '186xxx' },

    { id: '004', name: 'John', phone: '177xxx' },
    { id: '004', name: 'John', phone: '188xxx' },

    { id: '005', name: 'Sarah', phone: '133xxx' },
    { id: '005', name: 'Sarah', phone: '134xxx' },
  ])
}

main()
