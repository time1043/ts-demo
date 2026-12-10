import { reset, seed } from 'drizzle-seed'

import { db } from './db'
import { usersTable } from './schema'

async function main() {
  await reset(db, { usersTable })

  await seed(db, { usersTable }, { count: 15, seed: 1043 }).refine((funcs) => ({
    usersTable: {
      columns: {
        name: funcs.fullName(),
        age: funcs.int({ minValue: 18, maxValue: 65 }),
        email: funcs.email(),
      },
    },
  }))
}

main()
