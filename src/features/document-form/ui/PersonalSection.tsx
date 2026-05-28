import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { FormValues } from '../model/schema'
import Field from '@/shared/ui/Field/Field'
import Section from '@/shared/ui/Section/Section'
import styles from './FormSections.module.scss'

interface Props {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

export default function PersonalSection({ register, errors }: Props) {
  return (
    <Section title="Личные данные" icon="👤">
      <Field
        label="Фамилия"
        required
        placeholder="ИВАНОВ"
        error={errors.lastName?.message}
        {...register('lastName', { setValueAs: (v: string) => v.toUpperCase().trim() })}
      />
      <Field
        label="Имя"
        required
        placeholder="ИВАН"
        error={errors.firstName?.message}
        {...register('firstName', { setValueAs: (v: string) => v.toUpperCase().trim() })}
      />
      <Field
        label="Отчество"
        placeholder="ИВАНОВИЧ"
        error={errors.middleName?.message}
        {...register('middleName', { setValueAs: (v: string) => v.toUpperCase().trim() })}
      />

      <div className={styles.radioGroup}>
        <span className={styles.radioLabel}>
          Пол <span className={styles.required}>*</span>
        </span>
        <div className={styles.radioRow}>
          <label className={styles.radioOption}>
            <input type="radio" value="male" {...register('gender')} />
            Мужской
          </label>
          <label className={styles.radioOption}>
            <input type="radio" value="female" {...register('gender')} />
            Женский
          </label>
        </div>
        {errors.gender && <span className={styles.radioError}>{errors.gender.message}</span>}
      </div>

      <Field
        label="Дата рождения"
        required
        placeholder="01.01.1990"
        hint="ДД.ММ.ГГГГ"
        error={errors.birthDate?.message}
        {...register('birthDate')}
      />
      <Field
        label="Гражданство"
        placeholder="УЗБЕКИСТАН"
        hint="По умолчанию: УЗБЕКИСТАН"
        error={errors.citizenship?.message}
        {...register('citizenship', { setValueAs: (v: string) => v.toUpperCase().trim() })}
      />
    </Section>
  )
}
