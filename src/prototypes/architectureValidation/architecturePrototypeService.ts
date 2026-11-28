import {
  getArchitecturePrototypeDb,
  resetArchitecturePrototypeDb,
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
    const db = getArchitecturePrototypeDb()
    const existing = await db.persistenceChecks.get(PERSISTENCE_CHECK_ID)
    const record = createPersistenceCheckRecord(value, existing, new Date().toISOString())
    await db.persistenceChecks.put(record)
    const verified = await db.persistenceChecks.get(PERSISTENCE_CHECK_ID)
    if (!verified) throw new Error('The write completed, but the record could not be verified by reading it back.')
    return verified
  } catch (error) {
    if (error instanceof Error && error.message === 'Enter a test value before writing the record.') throw error
    throw new PrototypeOperationFailure('Write test record', error)
  }
}

export async function readPersistenceCheck(): Promise<PersistenceCheckRecord | undefined> {
  try {
    return await getArchitecturePrototypeDb().persistenceChecks.get(PERSISTENCE_CHECK_ID)
  } catch (error) {
    throw new PrototypeOperationFailure('Read stored record', error)
  }
}

export async function deletePersistenceCheck(): Promise<void> {
  try {
    await getArchitecturePrototypeDb().persistenceChecks.delete(PERSISTENCE_CHECK_ID)
  } catch (error) {
    throw new PrototypeOperationFailure('Delete test record', error)
  }
}

export async function deletePrototypeDatabase(): Promise<void> {
  try {
    await resetArchitecturePrototypeDb()
  } catch (error) {
    throw new PrototypeOperationFailure('Delete prototype database', error)
  }
}
