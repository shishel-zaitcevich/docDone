import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function InsuranceSection({ register, errors }: Props) {
  return (
    <Section title="Страховка (п.8 уведомления МВД)" icon="🏥">
      <Field
        label="Название организации, выдавшей полис"
        required
        placeholder="СОГАЗ"
        error={errors.insuranceName?.message}
        className={styles.fullWidth}
        {...register('insuranceName')}
      />
      <Field
        label="Серия полиса"
        required
        placeholder="ТМЮ"
        error={errors.insuranceSeries?.message}
        {...register('insuranceSeries')}
      />
      <Field
        label="Номер полиса"
        required
        placeholder="04204"
        error={errors.insuranceNumber?.message}
        {...register('insuranceNumber')}
      />
      <Field
        label="Дата выдачи полиса"
        required
        placeholder="01.01.2025"
        hint="ДД.ММ.ГГГГ"
        error={errors.insuranceDate?.message}
        {...register('insuranceDate')}
      />
    </Section>
  )
}
