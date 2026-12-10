import { reset, seed } from 'drizzle-seed'

import { db } from './db'
import { usersTable } from './schema'

async function main() {
  await reset(db, { usersTable })

  await seed(db, { usersTable })
}

main()
