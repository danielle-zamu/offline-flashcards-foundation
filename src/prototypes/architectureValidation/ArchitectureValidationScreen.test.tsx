import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ArchitectureValidationScreen } from './ArchitectureValidationScreen'
import * as service from './architecturePrototypeService'

vi.mock('./architecturePrototypeService', () => ({
  writePersistenceCheck: vi.fn(),
  readPersistenceCheck: vi.fn(),
  deletePersistenceCheck: vi.fn(),
  deletePrototypeDatabase: vi.fn(),
}))

const record = {
  id: 'phase-2-persistence-check' as const,
  value: 'iPhone persistence check 1',
  writeCount: 1,
  createdAt: '2026-11-28T07:00:00.000Z',
  updatedAt: '2026-11-28T07:00:00.000Z',
}

describe('ArchitectureValidationScreen', () => {
  beforeEach(() => vi.clearAllMocks())

  it('explains that the database is a prototype', () => {
    render(<ArchitectureValidationScreen />)
    expect(screen.getByText(/does not create flashcards/i)).toBeInTheDocument()
    expect(screen.getByText('flashcard-architecture-prototype')).toBeInTheDocument()
  })

  it('displays the record returned after a verified write', async () => {
    vi.mocked(service.writePersistenceCheck).mockResolvedValue(record)
    render(<ArchitectureValidationScreen />)
    fireEvent.change(screen.getByLabelText('Recognizable test value'), { target: { value: record.value } })
    fireEvent.click(screen.getByRole('button', { name: 'Write Test Record' }))
    await waitFor(() => expect(screen.getByText(record.value)).toBeInTheDocument())
    expect(service.writePersistenceCheck).toHaveBeenCalledWith(record.value)
  })

  it('reports an absent record as a normal result', async () => {
    vi.mocked(service.readPersistenceCheck).mockResolvedValue(undefined)
    render(<ArchitectureValidationScreen />)
    fireEvent.click(screen.getByRole('button', { name: 'Read Stored Record' }))
    await waitFor(() => expect(screen.getAllByText('No prototype record is currently stored.').length).toBeGreaterThan(0))
  })
})
