import { useState } from 'react'
import {
  ARCHITECTURE_PROTOTYPE_DB_NAME,
  ARCHITECTURE_PROTOTYPE_DB_VERSION,
  PERSISTENCE_CHECKS_STORE,
} from './architecturePrototypeDb'
import {
  deletePersistenceCheck,
  deletePrototypeDatabase,
  readPersistenceCheck,
  writePersistenceCheck,
} from './architecturePrototypeService'
import type { PersistenceCheckRecord } from './architecturePrototypeTypes'

type OperationStatus = 'idle' | 'working' | 'success' | 'error'

export function ArchitectureValidationScreen() {
  const [value, setValue] = useState('')
  const [record, setRecord] = useState<PersistenceCheckRecord | undefined>()
  const [recordKnown, setRecordKnown] = useState(false)
  const [status, setStatus] = useState<OperationStatus>('idle')
  const [message, setMessage] = useState('No operation has been run in this session.')
  const [operation, setOperation] = useState('None')
  const busy = status === 'working'

  async function run(label: string, task: () => Promise<void>) {
    setOperation(label)
    setStatus('working')
    setMessage(`${label} is in progress.`)
    try {
      await task()
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? `${error.name}: ${error.message}` : String(error))
    }
  }

  function handleWrite() {
    void run('Write test record', async () => {
      const stored = await writePersistenceCheck(value)
      setRecord(stored)
      setRecordKnown(true)
      setMessage('The record was written and verified by reading it back from IndexedDB.')
    })
  }

  function handleRead() {
    setRecord(undefined)
    setRecordKnown(false)
    void run('Read stored record', async () => {
      const stored = await readPersistenceCheck()
      setRecord(stored)
      setRecordKnown(true)
      setMessage(stored ? 'The stored record was read from IndexedDB.' : 'No prototype record is currently stored.')
    })
  }

  function handleDeleteRecord() {
    void run('Delete test record', async () => {
      await deletePersistenceCheck()
      setRecord(undefined)
      setRecordKnown(true)
      setMessage('The prototype record was deleted.')
    })
  }

  function handleDeleteDatabase() {
    if (!window.confirm('Delete the entire Phase 2 prototype database? This affects experimental data only.')) return
    void run('Delete prototype database', async () => {
      await deletePrototypeDatabase()
      setRecord(undefined)
      setRecordKnown(true)
      setMessage('The complete prototype database was deleted. It will be recreated only if another operation opens it.')
    })
  }

  return (
    <section className="screen validation-screen" aria-labelledby="page-title">
      <p className="eyebrow">Roadmap Phase 2</p>
      <h1 id="page-title">Architecture Validation</h1>
      <p className="lede">This screen stores one temporary test record in a separate prototype database. It does not create flashcards or use the future production database.</p>

      <div className="prototype-warning"><strong>Prototype only:</strong> do not enter passwords, personal study data, or sensitive information.</div>

      <dl className="technical-summary">
        <div><dt>Database</dt><dd>{ARCHITECTURE_PROTOTYPE_DB_NAME}</dd></div>
        <div><dt>Version</dt><dd>{ARCHITECTURE_PROTOTYPE_DB_VERSION}</dd></div>
        <div><dt>Store</dt><dd>{PERSISTENCE_CHECKS_STORE}</dd></div>
      </dl>

      <div className="prototype-panel">
        <label htmlFor="test-value">Recognizable test value</label>
        <input id="test-value" value={value} onChange={(event) => setValue(event.target.value)} disabled={busy} placeholder="Example: iPhone persistence check 1" />
        <div className="button-row">
          <button type="button" onClick={handleWrite} disabled={busy}>Write Test Record</button>
          <button type="button" onClick={handleRead} disabled={busy}>Read Stored Record</button>
          <button type="button" className="secondary" onClick={handleDeleteRecord} disabled={busy}>Delete Test Record</button>
          <button type="button" className="danger" onClick={handleDeleteDatabase} disabled={busy}>Delete Prototype Database</button>
        </div>
      </div>

      <section className={`operation-status ${status}`} aria-live="polite" aria-busy={busy}>
        <h2>Latest operation</h2>
        <p><strong>{operation}</strong></p>
        <p>{message}</p>
      </section>

      <section className="record-panel" aria-labelledby="record-title">
        <h2 id="record-title">Stored record</h2>
        {!recordKnown && <p>Select <strong>Read Stored Record</strong> to query IndexedDB.</p>}
        {recordKnown && !record && <p>No prototype record is currently stored.</p>}
        {record && (
          <dl className="record-details">
            <div><dt>ID</dt><dd>{record.id}</dd></div>
            <div><dt>Value</dt><dd>{record.value}</dd></div>
            <div><dt>Write count</dt><dd>{record.writeCount}</dd></div>
            <div><dt>Created UTC</dt><dd>{record.createdAt}</dd></div>
            <div><dt>Updated UTC</dt><dd>{record.updatedAt}</dd></div>
          </dl>
        )}
      </section>
    </section>
  )
}
