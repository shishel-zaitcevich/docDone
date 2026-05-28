import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function PassportSection({ register, errors }: Props) {
  return (
    <Section title="Паспорт иностранного гражданина" icon="🛂">
      <Field
        label="Номер паспорта"
        required
        placeholder="AA1234567"
        error={errors.passportNumber?.message}
        {...register('passportNumber')}
      />
      <Field
        label="Дата выдачи"
        required
        placeholder="01.01.2020"
        hint="ДД.ММ.ГГГГ"
        error={errors.passportIssuedDate?.message}
        {...register('passportIssuedDate')}
      />
      <Field
        label="Страна выдачи"
        placeholder="УЗБЕКИСТАН"
        hint="По умолчанию: страна гражданства"
        error={errors.passportIssuedCountry?.message}
        {...register('passportIssuedCountry', {
          setValueAs: (v: string) => v.toUpperCase().trim(),
        })}
      />
      <Field
        label="Кем выдан"
        required
        placeholder="МВД РЕСПУБЛИКИ УЗБЕКИСТАН"
        error={errors.passportIssuedBy?.message}
        className={styles.fullWidth}
        {...register('passportIssuedBy')}
      />
    </Section>
  )
}
