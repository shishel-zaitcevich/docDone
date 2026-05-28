'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  DocumentUploader,
  OcrUploader,
  PersonalSection,
  PassportSection,
  IdentifiersSection,
  PatentSection,
  ContractSection,
  generateDocuments,
  formSchema,
} from '@/features/document-form'
import type { FormValues, DocEntry, GenerateResult } from '@/features/document-form'
import styles from './page.module.scss'

export default function HomePage() {
  const [docs, setDocs] = useState<DocEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GenerateResult | null>(null)
  const [ocrFilled, setOcrFilled] = useState(0)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { patentSeries: '78', citizenship: '', passportIssuedCountry: '' },
  })

  const onSubmit = async (values: FormValues) => {
    const files = docs.filter((d) => d.file !== null).map((d) => d.file!)

    if (!files.length) {
      setResult({
        success: [],
        errors: [{ name: 'Файлы', message: 'Выберите документы и загрузите шаблоны' }],
      })
      return
    }

    setLoading(true)
    setResult(null)
    const res = await generateDocuments(files, values)
    setResult(res)
    setLoading(false)
  }

  const readyCount = docs.filter((d) => d.file).length

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <h1>📄 Заполнение документов</h1>
          <p>Заполните форму — данные подставятся в шаблоны и скачаются</p>
        </header>

        {/* <OcrUploader setValue={setValue} onFilled={setOcrFilled} /> */}

        {ocrFilled > 0 && (
          <div className={styles.ocrBanner}>
            ✓ Из документов распознано и заполнено полей: <strong>{ocrFilled}</strong> — проверьте и
            при необходимости исправьте
          </div>
        )}

        <DocumentUploader docs={docs} onChange={setDocs} />

        {/* <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate> */}
        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit, (errors) => console.log('VALIDATION ERRORS:', errors))}
          noValidate
        >
          <PersonalSection register={register} errors={errors} />
          <PassportSection register={register} errors={errors} />
          <IdentifiersSection register={register} errors={errors} />
          <PatentSection register={register} errors={errors} />
          <ContractSection register={register} errors={errors} />

          {result && (
            <div
              className={`${styles.result} ${result.errors.length ? styles.error : styles.success}`}
            >
              {result.success.length > 0 && (
                <div>✓ Готово: {result.success.length} файл(ов) скачано</div>
              )}
              {result.errors.length > 0 && (
                <>
                  <div>✗ Ошибки:</div>
                  <ul>
                    {result.errors.map((e, i) => (
                      <li key={i}>
                        {e.name}: {e.message}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          <div className={styles.sticky}>
            <button type="submit" className={styles.btn} disabled={loading || !readyCount}>
              {loading
                ? '⏳ Генерирую...'
                : `⬇️ Сгенерировать${readyCount ? ` ${readyCount} документ(а/ов)` : ''}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
