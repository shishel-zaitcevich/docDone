import { useEffect } from 'react'
import type { UseFormWatch, UseFormSetValue } from 'react-hook-form'

import { calcPatentValidTo } from '../lib/dateUtils'
import { FormValues } from '../model/schema'

interface Params {
  watch: UseFormWatch<FormValues>
  setValue: UseFormSetValue<FormValues>
}

/**
 * Хук автозаполнения зависимых полей:
 * - patentValidTo  = patentIssuedDate + 1 год - 1 день
 * - contractStartDate = contractDate
 * - contractEndDate   = patentValidTo
 */
export const useAutoFill = ({ watch, setValue }: Params): void => {
  const patentIssuedDate = watch('patentIssuedDate')
  const contractDate = watch('contractDate')
  const patentValidTo = watch('patentValidTo')

  useEffect(() => {
    if (!patentIssuedDate) return
    const [d, m, y] = patentIssuedDate.split('.')
    if (d?.length === 2 && m?.length === 2 && y?.length === 4) {
      setValue('patentValidTo', calcPatentValidTo(patentIssuedDate), { shouldValidate: true })
    }
  }, [patentIssuedDate, setValue])

  useEffect(() => {
    if (!contractDate) return
    const [d, m, y] = contractDate.split('.')
    if (d?.length === 2 && m?.length === 2 && y?.length === 4) {
      setValue('contractStartDate', contractDate, { shouldValidate: true })
    }
  }, [contractDate, setValue])

  useEffect(() => {
    if (!patentValidTo) return
    setValue('contractEndDate', patentValidTo, { shouldValidate: true })
  }, [patentValidTo, setValue])
}
