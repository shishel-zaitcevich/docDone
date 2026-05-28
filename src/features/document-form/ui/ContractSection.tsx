import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function ContractSection({ register, errors }: Props) {
  return (
    <Section title="Данные договора" icon="📝">
      <Field
        label="Номер договора"
        required
        placeholder="101"
        error={errors.contractNumber?.message}
        {...register('contractNumber')}
      />
      <Field
        label="Дата договора"
        required
        placeholder="30.10.2025"
        hint="ДД.ММ.ГГГГ"
        error={errors.contractDate?.message}
        {...register('contractDate')}
      />
      <Field
        label="Дата начала работ"
        required
        placeholder="30.10.2025"
        hint="ДД.ММ.ГГГГ"
        error={errors.contractStartDate?.message}
        {...register('contractStartDate')}
      />
      <Field
        label="Дата окончания работ"
        required
        placeholder="11.11.2025"
        hint="ДД.ММ.ГГГГ"
        error={errors.contractEndDate?.message}
        {...register('contractEndDate')}
      />
    </Section>
  )
}
