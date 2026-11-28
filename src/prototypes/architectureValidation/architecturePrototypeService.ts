import Dexie from 'dexie'
import {
  architecturePrototypeDb,
  ARCHITECTURE_PROTOTYPE_DB_NAME,
} from './architecturePrototypeDb'
import {
  createPersistenceCheckRecord,
  PERSISTENCE_CHECK_ID,
  type PersistenceCheckRecord,
  type PrototypeOperationError,
} from './architecturePrototypeTypes'

export class PrototypeOperationFailure extends Error {
  readonly details: PrototypeOperationError

  constructor(operation: string, cause: unknown) {
    const source = cause instanceof Error ? cause : new Error(String(cause))
    super(`${operation} failed: ${source.message}`)
    this.name = 'PrototypeOperationFailure'
    this.details = { operation, name: source.name, message: source.message }
  }
}

export async function writePersistenceCheck(value: string): Promise<PersistenceCheckRecord> {
  try {
    const existing = await architecturePrototypeDb.persistenceChecks.get(PERSISTENCE_CHECK_ID)
    const record = createPersistenceCheckRecord(value, existing, new Date().toISOString())
    await architecturePrototypeDb.persistenceChecks.put(record)
    const verified = await architecturePrototypeDb.persistenceChecks.get(PERSISTENCE_CHECK_ID)
    if (!verified) throw new Error('The write completed, but the record could not be verified by reading it back.')
    return verified
  } catch (error) {
    if (error instanceof Error && error.message === 'Enter a test value before writing the record.') throw error
    throw new PrototypeOperationFailure('Write test record', error)
  }
}

export async function readPersistenceCheck(): Promise<PersistenceCheckRecord | undefined> {
  try {
    return await architecturePrototypeDb.persistenceChecks.get(PERSISTENCE_CHECK_ID)
  } catch (error) {
    throw new PrototypeOperationFailure('Read stored record', error)
  }
}

export async function deletePersistenceCheck(): Promise<void> {
  try {
    await architecturePrototypeDb.persistenceChecks.delete(PERSISTENCE_CHECK_ID)
  } catch (error) {
    throw new PrototypeOperationFailure('Delete test record', error)
  }
}

export async function deletePrototypeDatabase(): Promise<void> {
  try {
    architecturePrototypeDb.close()
    await Dexie.delete(ARCHITECTURE_PROTOTYPE_DB_NAME)
  } catch (error) {
    throw new PrototypeOperationFailure('Delete prototype database', error)
  }
}
