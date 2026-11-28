export const PERSISTENCE_CHECK_ID = 'phase-2-persistence-check' as const

export interface PersistenceCheckRecord {
  id: typeof PERSISTENCE_CHECK_ID
  value: string
  writeCount: number
  createdAt: string
  updatedAt: string
}

export interface PrototypeOperationError {
  operation: string
  name: string
  message: string
}

export function createPersistenceCheckRecord(
  value: string,
  existing: PersistenceCheckRecord | undefined,
  now: string,
): PersistenceCheckRecord {
  const trimmedValue = value.trim()
  if (!trimmedValue) throw new Error('Enter a test value before writing the record.')

  return {
    id: PERSISTENCE_CHECK_ID,
    value: trimmedValue,
    writeCount: (existing?.writeCount ?? 0) + 1,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  }
}
