import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function PatentSection({ register, errors }: Props) {
  return (
    <Section title="Патент" icon="📋">
      <div className={styles.seriesRow}>
        <Field label="Серия" disabled value="78" hint="Всегда 78" {...register('patentSeries')} />
        <Field
          label="Номер"
          required
          placeholder="1234567"
          hint="Только цифры"
          error={errors.patentNumber?.message}
          {...register('patentNumber')}
        />
      </div>

      <Field
        label="Дата выдачи"
        required
        placeholder="01.01.2024"
        hint="ДД.ММ.ГГГГ"
        error={errors.patentIssuedDate?.message}
        {...register('patentIssuedDate')}
      />
      {/* <Field
        label="Действует с"
        required
        placeholder="01.01.2024"
        hint="ДД.ММ.ГГГГ"
        error={errors.patentValidFrom?.message}
        {...register('patentValidFrom')}
      /> */}
      <Field
        label="Действует по"
        required
        placeholder="31.12.2024"
        hint="ДД.ММ.ГГГГ"
        error={errors.patentValidTo?.message}
        {...register('patentValidTo')}
      />
      <Field
        label="Вид деятельности"
        required
        placeholder="Подсобный рабочий"
        error={errors.patentActivity?.message}
        {...register('patentActivity')}
      />
    </Section>
  )
}
