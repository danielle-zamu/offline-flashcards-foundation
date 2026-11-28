import Dexie, { type EntityTable } from 'dexie'
import type { PersistenceCheckRecord } from './architecturePrototypeTypes'

export const ARCHITECTURE_PROTOTYPE_DB_NAME = 'flashcard-architecture-prototype'
export const ARCHITECTURE_PROTOTYPE_DB_VERSION = 1
export const PERSISTENCE_CHECKS_STORE = 'persistenceChecks'

class ArchitecturePrototypeDatabase extends Dexie {
  persistenceChecks!: EntityTable<PersistenceCheckRecord, 'id'>

  constructor() {
    super(ARCHITECTURE_PROTOTYPE_DB_NAME)
    this.version(ARCHITECTURE_PROTOTYPE_DB_VERSION).stores({
      persistenceChecks: 'id',
    })
  }
}

export const architecturePrototypeDb = new ArchitecturePrototypeDatabase()
