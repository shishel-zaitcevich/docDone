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

export const buildTemplateData = (v: FormValues): Record<string, string> => {
  const fullName = getFullName(v)
  const citizenship = v.citizenship.trim() || 'УЗБЕКИСТАН'
  const { citizen, named, acting } = getGender(v)

  return {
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
    ПАТЕНТ_ДЕЙСТВУЕТ_С: v.patentValidFrom,
    ПАТЕНТ_ДЕЙСТВУЕТ_ПО: v.patentValidTo,
    ПАТЕНТ_ДЕЯТЕЛЬНОСТЬ: v.patentActivity,
    // ПАТЕНТ_ТЕРРИТОРИЯ: v.patentTerritory,

    ДОГОВОР_НОМЕР: v.contractNumber,
    ДОГОВОР_ДАТА: v.contractDate,
    ДОГОВОР_ДАТА_ДЛИННАЯ: formatLong(v.contractDate),
    ДОГОВОР_НАЧАЛО: v.contractStartDate,
    ДОГОВОР_КОНЕЦ: v.contractEndDate,
    // ДОГОВОР_СУММА: v.contractAmount,
    // АДРЕС_ОБЪЕКТА: v.workAddress,
  }
}
