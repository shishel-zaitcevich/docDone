/**
 * Добавляет 1 год к дате и вычитает 1 день — для расчёта срока действия патента.
 * Учитывает високосные годы.
 * Вход/выход: строка формата ДД.ММ.ГГГГ
 */
export const calcPatentValidTo = (issuedDate: string): string => {
  const [d, m, y] = issuedDate.split('.').map(Number)
  if (!d || !m || !y) return ''

  const date = new Date(y, m - 1, d)
  if (isNaN(date.getTime())) return ''

  // +1 год, -1 день
  date.setFullYear(date.getFullYear() + 1)
  date.setDate(date.getDate() - 1)

  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yyyy = date.getFullYear()

  return `${dd}.${mm}.${yyyy}`
}
