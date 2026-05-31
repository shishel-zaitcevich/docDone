// import type { FormValues } from '../model/schema'

// const MONTHS: Record<string, string> = {
//   '01': 'января',
//   '02': 'февраля',
//   '03': 'марта',
//   '04': 'апреля',
//   '05': 'мая',
//   '06': 'июня',
//   '07': 'июля',
//   '08': 'августа',
//   '09': 'сентября',
//   '10': 'октября',
//   '11': 'ноября',
//   '12': 'декабря',
// }

// const formatLong = (date: string) => {
//   const [d, m, y] = date.split('.')
//   return `«${d}» ${MONTHS[m] ?? m} ${y} г.`
// }

// const getFullName = (v: FormValues) =>
//   [v.lastName, v.firstName, v.middleName].filter(Boolean).join(' ')

// const getSignature = (v: FormValues) => `${v.firstName.charAt(0).toUpperCase()}. ${v.lastName}`

// const getGender = (v: FormValues) =>
//   v.gender === 'male'
//     ? { citizen: 'гражданин', named: 'именуемый', acting: 'действующий' }
//     : { citizen: 'гражданка', named: 'именуемая', acting: 'действующая' }

// export const buildTemplateData = (v: FormValues): Record<string, string> => {
//   const fullName = getFullName(v)
//   const citizenship = v.citizenship.trim() || 'УЗБЕКИСТАН'
//   const { citizen, named, acting } = getGender(v)

//   return {
//     ФИО: fullName,
//     ФАМИЛИЯ: v.lastName,
//     ИМЯ: v.firstName,
//     ОТЧЕСТВО: v.middleName,
//     ПОДПИСЬ: getSignature(v),

//     ГРАЖДАНИН: citizen,
//     ИМЕНУЕМЫЙ: named,
//     ДЕЙСТВУЮЩИЙ: acting,

//     ДАТА_РОЖДЕНИЯ: v.birthDate,
//     ГРАЖДАНСТВО: citizenship.toUpperCase(),

//     ПАСПОРТ_НОМЕР: v.passportNumber,
//     ПАСПОРТ_КЕМ_ВЫДАН: v.passportIssuedBy,
//     ПАСПОРТ_ДАТА_ВЫДАЧИ: v.passportIssuedDate,
//     ПАСПОРТ_СТРАНА: (v.passportIssuedCountry.trim() || citizenship).toUpperCase(),

//     ИНН: v.inn,
//     СНИЛС: v.snils,
//     АДРЕС_РЕГИСТРАЦИИ: v.registrationAddress,

//     ПАТЕНТ_СЕРИЯ: v.patentSeries,
//     ПАТЕНТ_НОМЕР: v.patentNumber,
//     ПАТЕНТ_СЕРИЯ_НОМЕР: `${v.patentSeries} № ${v.patentNumber}`,
//     ПАТЕНТ_ДАТА_ВЫДАЧИ: v.patentIssuedDate,
//     // ПАТЕНТ_ДЕЙСТВУЕТ_С: v.patentValidFrom,
//     ПАТЕНТ_ДЕЙСТВУЕТ_ПО: v.patentValidTo,
//     ПАТЕНТ_ДЕЯТЕЛЬНОСТЬ: v.patentActivity,

//     ДОГОВОР_НОМЕР: v.contractNumber,
//     ДОГОВОР_ДАТА: v.contractDate,
//     ДОГОВОР_ДАТА_ДЛИННАЯ: formatLong(v.contractDate),
//     ДОГОВОР_НАЧАЛО: v.contractStartDate,
//     ДОГОВОР_КОНЕЦ: v.contractEndDate,
//   }
// }

import type { FormValues } from '../model/schema'

const MONTHS: Record<string, string> = {
  '01': 'января',
  '02': 'февраля',
  '03': 'марта',
  '04': 'апреля',
  '05': 'мая',
  '06': 'июня',
  '07': 'июля',
  '08': 'августа',
  '09': 'сентября',
  '10': 'октября',
  '11': 'ноября',
  '12': 'декабря',
}

const formatLong = (date: string) => {
  const [d, m, y] = date.split('.')
  return `«${d}» ${MONTHS[m] ?? m} ${y} г.`
}

const getFullName = (v: FormValues) =>
  [v.lastName, v.firstName, v.middleName].filter(Boolean).join(' ')

const getSignature = (v: FormValues) => `${v.firstName.charAt(0).toUpperCase()}. ${v.lastName}`

const getGender = (v: FormValues) =>
  v.gender === 'male'
    ? { citizen: 'гражданин', named: 'именуемый', acting: 'действующий' }
    : { citizen: 'гражданка', named: 'именуемая', acting: 'действующая' }

/**
 * Разбивает строку на символы и возвращает объект вида:
 * { PREFIX_1: 'А', PREFIX_2: 'Б', ..., PREFIX_N: '' }
 * Пустые ячейки заполняются пустой строкой до maxLen.
 */
// const splitToChars = (value: string, prefix: string, maxLen: number): Record<string, string> =>
//   Object.fromEntries(
//     Array.from({ length: maxLen }, (_, i) => [`${prefix}_${i + 1}`, value[i] ?? ''])
//   )

const splitToChars = (value: string, prefix: string, maxLen: number): Record<string, string> => {
  const upperValue = value.toLocaleUpperCase('ru-RU')

  return Object.fromEntries(
    Array.from({ length: maxLen }, (_, i) => [`${prefix}_${i + 1}`, upperValue[i] ?? ''])
  )
}

/**
 * Разбивает дату формата ДД.ММ.ГГГГ на посимвольные плейсхолдеры.
 * Точки пропускаются — берём только цифры: д1 д2 м1 м2 г1 г2 г3 г4
 */
const splitDate = (date: string, prefix: string): Record<string, string> => {
  const digits = date.replace(/\./g, '')
  return splitToChars(digits, prefix, 8)
}

export const buildTemplateData = (v: FormValues): Record<string, string> => {
  const fullName = getFullName(v)
  const citizenship = v.citizenship.trim() || 'УЗБЕКИСТАН'
  const { citizen, named, acting } = getGender(v)

  const [passportSeries = '', passportNumber = ''] = v.passportNumber.trim().split(/\s+/)

  return {
    // Обычные теги (для ГПХ и приложений)
    ФИО: fullName,
    ФАМИЛИЯ: v.lastName,
    ИМЯ: v.firstName,
    ОТЧЕСТВО: v.middleName,
    ПОДПИСЬ: getSignature(v),

    ГРАЖДАНИН: citizen,
    ИМЕНУЕМЫЙ: named,
    ДЕЙСТВУЮЩИЙ: acting,

    ДАТА_РОЖДЕНИЯ: v.birthDate,
    ГРАЖДАНСТВО: citizenship.toUpperCase(),

    ПАСПОРТ_НОМЕР: v.passportNumber,
    ПАСПОРТ_КЕМ_ВЫДАН: v.passportIssuedBy,
    ПАСПОРТ_ДАТА_ВЫДАЧИ: v.passportIssuedDate,
    ПАСПОРТ_СТРАНА: (v.passportIssuedCountry.trim() || citizenship).toUpperCase(),

    ИНН: v.inn,
    СНИЛС: v.snils,
    АДРЕС_РЕГИСТРАЦИИ: v.registrationAddress,

    ПАТЕНТ_СЕРИЯ: v.patentSeries,
    ПАТЕНТ_НОМЕР: v.patentNumber,
    ПАТЕНТ_СЕРИЯ_НОМЕР: `${v.patentSeries} № ${v.patentNumber}`,
    ПАТЕНТ_ДАТА_ВЫДАЧИ: v.patentIssuedDate,
    // ПАТЕНТ_ДЕЙСТВУЕТ_С: v.patentValidFrom,
    ПАТЕНТ_ДЕЙСТВУЕТ_ПО: v.patentValidTo,
    ПАТЕНТ_ДЕЯТЕЛЬНОСТЬ: v.patentActivity,

    СТРАХОВКА_НАЗВАНИЕ: v.insuranceName,
    СТРАХОВКА_СЕРИЯ: v.insuranceSeries,
    СТРАХОВКА_НОМЕР: v.insuranceNumber,
    СТРАХОВКА_ДАТА: v.insuranceDate,

    ДОГОВОР_НОМЕР: v.contractNumber,
    ДОГОВОР_ДАТА: v.contractDate,
    ДОГОВОР_ДАТА_ДЛИННАЯ: formatLong(v.contractDate),
    ДОГОВОР_НАЧАЛО: v.contractStartDate,
    ДОГОВОР_КОНЕЦ: v.contractEndDate,

    ...splitToChars(v.lastName, 'Ф', 30),
    ...splitToChars(v.firstName, 'И', 26),
    ...splitToChars(v.middleName ?? '', 'О', 26),
    ...splitToChars(citizenship, 'ГР', 20),
    ...splitDate(v.birthDate, 'ДР'),

    ...splitToChars('ПАСПОРТ', 'ДОК', 14),
    ...splitToChars(passportSeries, 'ПС', 7),
    ...splitToChars(passportNumber, 'ПН', 9),
    ...splitDate(v.passportIssuedDate, 'ПД'),
    ...splitToChars(v.passportIssuedBy, 'ПВ', 30),

    ...splitToChars(v.patentNumber, 'ПАТ', 10),
    ...splitDate(v.patentIssuedDate, 'ПАД'),

    ...splitToChars(v.patentActivity.slice(0, 30), 'ВД', 30),
    ...splitToChars(v.patentActivity.slice(30), 'ВД2', 30),

    ...splitDate(v.contractDate, 'ДОГ'),
    ...splitToChars(v.inn, 'ИНН', 12),

    ...splitToChars(v.insuranceName.slice(0, 93), 'СН', 93),
    ...splitToChars(v.insuranceName.slice(30), 'СН2', 30),
    ...splitToChars(v.insuranceSeries, 'СС', 10),
    ...splitToChars(v.insuranceNumber, 'СНОМ', 15),
    ...splitDate(v.insuranceDate, 'СД'),
  }
}
