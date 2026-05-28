'use client'

import { useRef } from 'react'
import type { DocEntry, DocumentType } from '../model/types'
import { DOCUMENT_TYPES, DOCUMENT_LABELS } from '../model/types'
import styles from './DocumentUploader.module.scss'

interface Props {
  docs: DocEntry[]
  onChange: (docs: DocEntry[]) => void
}

export default function DocumentUploader({ docs, onChange }: Props) {
  const isSelected = (id: DocumentType) => docs.some((d) => d.id === id)
  const getFile = (id: DocumentType) => docs.find((d) => d.id === id)?.file ?? null

  const toggle = (id: DocumentType) => {
    if (isSelected(id)) {
      onChange(docs.filter((d) => d.id !== id))
    } else {
      onChange([...docs, { id, file: null }])
    }
  }

  const setFile = (id: DocumentType, file: File) =>
    onChange(docs.map((d) => (d.id === id ? { ...d, file } : d)))

  const removeFile = (id: DocumentType) =>
    onChange(docs.map((d) => (d.id === id ? { ...d, file: null } : d)))

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>📂</span>
        <span className={styles.title}>Выберите документы для заполнения</span>
      </div>

      <div className={styles.list}>
        {DOCUMENT_TYPES.map((id) => {
          const selected = isSelected(id)
          const file = getFile(id)

          return (
            <div key={id} className={`${styles.item} ${selected ? styles.active : ''}`}>
              <div className={styles.itemHeader}>
                <input
                  id={`doc-${id}`}
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selected}
                  onChange={() => toggle(id)}
                />
                <label htmlFor={`doc-${id}`} className={styles.label}>
                  {DOCUMENT_LABELS[id]}
                </label>
              </div>

              {selected && (
                <div className={styles.upload}>
                  <UploadButton docId={id} onFile={(f) => setFile(id, f)} />
                  {file ? (
                    <>
                      <span className={styles.fileName}>✓ {file.name}</span>
                      <button
                        type="button"
                        className={styles.removeBtn}
                        onClick={() => removeFile(id)}
                      >
                        ✕
                      </button>
                    </>
                  ) : (
                    <span className={styles.hint}>Загрузите шаблон .docx</span>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function UploadButton({ docId, onFile }: { docId: string; onFile: (f: File) => void }) {
  const ref = useRef<HTMLInputElement>(null)

  return (
    <>
      <button type="button" className={styles.uploadBtn} onClick={() => ref.current?.click()}>
        📎 Загрузить шаблон
      </button>
      <input
        ref={ref}
        type="file"
        accept=".docx"
        className={styles.fileInput}
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onFile(f)
          e.target.value = ''
        }}
      />
    </>
  )
}
