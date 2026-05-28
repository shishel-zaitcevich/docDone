import { z } from 'zod'

const cyrillic = (label: string) =>
  z
    .string()
    .min(1, `${label} обязательно`)
    .regex(/^[А-ЯЁа-яё\s-]+$/, `${label}: только кириллица`)

const cyrillicWithDigits = (label: string) =>
  z
    .string()
    .min(1, `${label} обязательно`)
    .regex(/^[А-ЯЁа-яё0-9\s№.,"/()-]+$/, `${label}: кириллица, цифры, знаки`)

const date = (label: string) =>
  z
    .string()
    .min(1, `${label} обязательно`)
    .regex(/^\d{2}\.\d{2}\.\d{4}$/, `${label}: формат ДД.ММ.ГГГГ`)

export const formSchema = z.object({
  // Личные данные
  lastName: cyrillic('Фамилия'),
  firstName: cyrillic('Имя'),
  middleName: z.string().regex(/^[А-ЯЁа-яё\s-]*$/, 'Отчество: только кириллица'),
  gender: z.enum(['male', 'female'], { message: 'Выберите пол' }),
  birthDate: date('Дата рождения'),
  citizenship: z.string(),

  // Паспорт
  passportNumber: z.string().min(1, 'Номер паспорта обязателен'),
  passportIssuedBy: cyrillicWithDigits('Кем выдан'),
  passportIssuedDate: date('Дата выдачи паспорта'),
  passportIssuedCountry: z.string(),

  // Идентификаторы
  inn: z
    .string()
    .min(1, 'ИНН обязателен')
    .regex(/^\d{12}$/, 'ИНН: 12 цифр'),
  snils: z
    .string()
    .min(1, 'СНИЛС обязателен')
    .regex(/^\d{3}-\d{3}-\d{3} \d{2}$/, 'СНИЛС: формат XXX-XXX-XXX XX'),
  registrationAddress: z.string().min(1, 'Адрес регистрации обязателен'),

  // Патент
  patentSeries: z.literal('78'),
  patentNumber: z.string().min(1, 'Номер патента обязателен').regex(/^\d+$/, 'Только цифры'),
  patentIssuedDate: date('Дата выдачи патента'),
  patentValidFrom: date('Патент действует с'),
  patentValidTo: date('Патент действует по'),
  patentActivity: z.string().min(1, 'Вид деятельности обязателен'),
  // patentTerritory: z.string().min(1, 'Территория действия обязательна'),

  // Договор
  contractNumber: z.string().min(1, 'Номер договора обязателен'),
  contractDate: date('Дата договора'),
  contractStartDate: date('Дата начала работ'),
  contractEndDate: date('Дата окончания работ'),
  // contractAmount: z
  //   .string()
  //   .min(1, 'Стоимость обязательна')
  //   .regex(/^\d+([.,]\d{1,2})?$/, 'Стоимость: число'),
  // workAddress: z.string().min(1, 'Адрес объекта обязателен'),
})

export type FormValues = z.infer<typeof formSchema>
