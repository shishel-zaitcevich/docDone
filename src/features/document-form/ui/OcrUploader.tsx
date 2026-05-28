'use client'

import { useRef, useState, useCallback } from 'react'
import type { UseFormSetValue } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import styles from './OcrUploader.module.scss'

type OcrFields = Partial<FormValues>

type FileStatus = 'idle' | 'loading' | 'done' | 'error'

interface OcrFile {
  id: string
  file: File
  status: FileStatus
  error?: string
}

interface Props {
  setValue: UseFormSetValue<FormValues>
  onFilled: (count: number) => void
}

const getFileIcon = (file: File) => {
  if (file.type === 'application/pdf') return '📄'
  if (file.type.startsWith('image/')) return '🖼️'
  return '📎'
}

export default function OcrUploader({ setValue, onFilled }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<OcrFile[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [totalFilled, setTotalFilled] = useState(0)

  const addFiles = useCallback((incoming: FileList | File[]) => {
    const newEntries: OcrFile[] = Array.from(incoming).map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      status: 'idle',
    }))
    setFiles((prev) => [...prev, ...newEntries])
  }, [])

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))

  const setStatus = (id: string, status: FileStatus, error?: string) =>
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status, error } : f)))

  const processFile = async (entry: OcrFile) => {
    setStatus(entry.id, 'loading')

    try {
      const formData = new FormData()
      formData.append('file', entry.file)

      const res = await fetch('/api/ocr', { method: 'POST', body: formData })
      const json = await res.json()

      if (!res.ok || json.error) {
        throw new Error(json.error ?? 'Ошибка сервера')
      }

      const fields: OcrFields = json.fields
      let count = 0

      ;(Object.keys(fields) as (keyof OcrFields)[]).forEach((key) => {
        const val = fields[key]
        if (val !== undefined && val !== '') {
          setValue(key, val as never, { shouldValidate: true })
          count++
        }
      })

      setStatus(entry.id, 'done')
      setTotalFilled((prev) => {
        const next = prev + count
        onFilled(next)
        return next
      })
    } catch (err) {
      setStatus(entry.id, 'error', err instanceof Error ? err.message : 'Ошибка')
    }
  }

  const processAll = () => {
    files.filter((f) => f.status === 'idle' || f.status === 'error').forEach(processFile)
  }

  const pendingCount = files.filter((f) => f.status === 'idle' || f.status === 'error').length
  const hasFiles = files.length > 0

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>🔍</span>
        <div>
          <div className={styles.title}>Распознавание документов</div>
          <div className={styles.subtitle}>
            Загрузите паспорт, патент, страховку — данные автоматически заполнят форму
          </div>
        </div>
      </div>

      <div
        className={`${styles.dropZone} ${dragOver ? styles.dragOver : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          addFiles(e.dataTransfer.files)
        }}
      >
        <div className={styles.dropIcon}>📂</div>
        <div className={styles.dropText}>Нажмите или перетащите файлы сюда</div>
        <div className={styles.dropHint}>
          PDF, JPEG, PNG · паспорт, патент (обе стороны), страховка
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        className={styles.fileInput}
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files)
          e.target.value = ''
        }}
      />

      {hasFiles && (
        <div className={styles.fileList}>
          {files.map((entry) => (
            <div
              key={entry.id}
              className={`${styles.fileItem} ${entry.status !== 'idle' ? styles[entry.status] : ''}`}
            >
              <span className={styles.fileIcon}>{getFileIcon(entry.file)}</span>
              <span className={styles.fileName}>{entry.file.name}</span>
              <span className={styles.fileStatus}>
                {entry.status === 'loading' && '⏳ Распознаю...'}
                {entry.status === 'done' && <span className={styles.statusDone}>✓ Готово</span>}
                {entry.status === 'error' && (
                  <span className={styles.statusError}>✗ {entry.error}</span>
                )}
              </span>
              {entry.status !== 'loading' && (
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => removeFile(entry.id)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {pendingCount > 0 && (
        <button type="button" className={styles.processBtn} onClick={processAll}>
          🔍 Распознать {pendingCount} файл{pendingCount > 1 ? 'а' : ''}
        </button>
      )}

      {totalFilled > 0 && (
        <div className={styles.filledBadge}>✓ Заполнено полей из документов: {totalFilled}</div>
      )}
    </div>
  )
}
