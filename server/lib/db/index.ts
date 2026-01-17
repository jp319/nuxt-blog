import { drizzle } from 'drizzle-orm/node-postgres'
import env from '../env'
import * as schema from './schema'

const db = drizzle({
  connection: {
    connectionString: env.DATABASE_URL!,
    ssl: true,
  },
  casing: 'snake_case',
  schema,
})

export default db
