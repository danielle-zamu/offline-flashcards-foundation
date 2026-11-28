import { describe, expect, it } from 'vitest'
import { createPersistenceCheckRecord } from './architecturePrototypeTypes'

describe('prototype record construction', () => {
  it('creates the first record with UTC timestamps', () => {
    const now = '2026-11-28T07:00:00.000Z'
    const record = createPersistenceCheckRecord('  Windows check 1  ', undefined, now)
    expect(record).toEqual({
      id: 'phase-2-persistence-check',
      value: 'Windows check 1',
      writeCount: 1,
      createdAt: now,
      updatedAt: now,
    })
  })

  it('preserves createdAt and increments writeCount', () => {
    const existing = createPersistenceCheckRecord('first', undefined, '2026-11-28T07:00:00.000Z')
    const updated = createPersistenceCheckRecord('second', existing, '2026-11-28T08:00:00.000Z')
    expect(updated.createdAt).toBe(existing.createdAt)
    expect(updated.updatedAt).toBe('2026-11-28T08:00:00.000Z')
    expect(updated.writeCount).toBe(2)
    expect(updated.value).toBe('second')
  })

  it('rejects a blank value', () => {
    expect(() => createPersistenceCheckRecord('   ', undefined, new Date().toISOString()))
      .toThrow('Enter a test value before writing the record.')
  })
})
