import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function IdentifiersSection({ register, errors }: Props) {
  return (
    <Section title="ИНН, СНИЛС и адрес" icon="🪪">
      <Field
        label="ИНН"
        required
        placeholder="123456789012"
        hint="12 цифр"
        maxLength={12}
        error={errors.inn?.message}
        {...register('inn')}
      />
      <Field
        label="СНИЛС"
        required
        placeholder="123-456-789 01"
        hint="XXX-XXX-XXX XX"
        maxLength={14}
        error={errors.snils?.message}
        {...register('snils')}
      />
      <Field
        label="Адрес регистрации"
        required
        placeholder="г. Санкт-Петербург, ул. Примерная, д. 1, кв. 1"
        error={errors.registrationAddress?.message}
        className={styles.fullWidth}
        {...register('registrationAddress')}
      />
    </Section>
  )
}
