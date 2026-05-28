export type Gender = 'male' | 'female'

export const DOCUMENT_TYPES = [
  'gph',
  'appendix1',
  'appendix2',
  'termination',
  'petition',
  'notification',
] as const

export type DocumentType = (typeof DOCUMENT_TYPES)[number]

export const DOCUMENT_LABELS: Record<DocumentType, string> = {
  gph: 'ГПХ — Договор на выполнение работ',
  appendix1: 'Приложение № 1 к ГПХ',
  appendix2: 'Приложение № 2 к ГПХ (продление патента)',
  termination: 'Соглашение о расторжении договора',
  petition: 'Ходатайство о переоформлении патента',
  notification: 'Уведомление (форма МВД)',
}

export interface DocEntry {
  id: DocumentType
  file: File | null
}
