import Dexie, { type EntityTable } from 'dexie'
import type { PersistenceCheckRecord } from './architecturePrototypeTypes'

export const ARCHITECTURE_PROTOTYPE_DB_NAME = 'flashcard-architecture-prototype'
export const ARCHITECTURE_PROTOTYPE_DB_VERSION = 1
export const PERSISTENCE_CHECKS_STORE = 'persistenceChecks'

export class ArchitecturePrototypeDatabase extends Dexie {
  persistenceChecks!: EntityTable<PersistenceCheckRecord, 'id'>

  constructor() {
    super(ARCHITECTURE_PROTOTYPE_DB_NAME)
    this.version(ARCHITECTURE_PROTOTYPE_DB_VERSION).stores({
      persistenceChecks: 'id',
    })
  }
}

let architecturePrototypeDb = new ArchitecturePrototypeDatabase()

export function getArchitecturePrototypeDb(): ArchitecturePrototypeDatabase {
  return architecturePrototypeDb
}

export async function resetArchitecturePrototypeDb(): Promise<void> {
  architecturePrototypeDb.close()
  await Dexie.delete(ARCHITECTURE_PROTOTYPE_DB_NAME)
  architecturePrototypeDb = new ArchitecturePrototypeDatabase()
  await architecturePrototypeDb.open()
}
