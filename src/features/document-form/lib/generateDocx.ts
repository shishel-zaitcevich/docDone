import PizZip from 'pizzip'
import Docxtemplater from 'docxtemplater'
import { buildTemplateData } from './placeholders'
import type { FormValues } from '../model/schema'

const readAsArrayBuffer = (file: File): Promise<ArrayBuffer> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as ArrayBuffer)
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })

const buildFileName = (lastName: string, originalName: string) =>
  `${lastName}_${originalName.replace(/\.docx$/i, '')}.docx`

const downloadBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/**
 * Word разбивает теги {ТЭГ} на несколько XML-runs из-за проверки орфографии
 * и разного форматирования символов. Docxtemplater не находит такие теги.
 *
 * Эта функция:
 * 1. Удаляет <w:proofErr> — теги проверки орфографии, которые разрывают runs
 * 2. Отделяет пробел от "{ " в конце w:t, чтобы { оказался в отдельном run
 * 3. Итеративно склеивает: <w:t>{</w:t> + <w:t>NAME</w:t> + <w:t>}</w:t> → <w:t>{NAME}</w:t>
 *    включая случаи, когда само имя тега разбито на несколько runs
 */
const fixSplitTags = (zip: PizZip): void => {
  const docFile = zip.files['word/document.xml']
  if (!docFile) return

  let xml: string = docFile.asText()

  // Шаг 1: убираем proofErr — они стоят между runs и ломают паттерны
  xml = xml.replace(/<w:proofErr[^/]*\/>/g, '')

  // Шаг 2: если { прилеплен к пробелу в конце w:t (" {"), разделяем их
  xml = xml.replace(
    /<w:t xml:space="preserve"> \{<\/w:t>/g,
    '<w:t xml:space="preserve"> </w:t></w:r><w:r><w:t>{</w:t>'
  )

  // Шаг 3: итеративно склеиваем разбитые теги
  // Паттерн разбивки: <w:t>{ЧАСТЬ}</w:t></w:r> <w:r...><w:rPr...></w:rPr><w:t...>СЛЕДУЮЩАЯ_ЧАСТЬ</w:t>
  let prev = ''
  while (prev !== xml) {
    prev = xml

    // Склеиваем { (или { + начало имени) с продолжением имени
    xml = xml.replace(
      /<w:t>(\{[А-ЯЁA-Z_0-9]*)<\/w:t><\/w:r><w:r[^>]*>(?:<w:rPr>(?:(?!<w:rPr>)[\s\S])*?<\/w:rPr>)?<w:t[^>]*>([А-ЯЁA-Z_0-9]+)<\/w:t>/gs,
      '<w:t>$1$2</w:t>'
    )

    // Склеиваем имя тега с закрывающей }
    xml = xml.replace(
      /<w:t>(\{[А-ЯЁA-Z_0-9]+)<\/w:t><\/w:r><w:r[^>]*>(?:<w:rPr>(?:(?!<w:rPr>)[\s\S])*?<\/w:rPr>)?<w:t[^>]*>(\})/gs,
      '<w:t>$1$2'
    )
  }

  zip.file('word/document.xml', xml)
}

export const fillDocxTemplate = async (file: File, values: FormValues): Promise<void> => {
  const buffer = await readAsArrayBuffer(file)
  const zip = new PizZip(buffer)

  fixSplitTags(zip)

  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    nullGetter: () => '',
  })

  doc.render(buildTemplateData(values))

  const blob = doc.getZip().generate({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    compression: 'DEFLATE',
  })

  downloadBlob(blob, buildFileName(values.lastName, file.name))
}

export interface GenerateResult {
  success: string[]
  errors: { name: string; message: string }[]
}

export const generateDocuments = async (
  files: File[],
  values: FormValues
): Promise<GenerateResult> => {
  const success: string[] = []
  const errors: { name: string; message: string }[] = []

  for (const file of files) {
    try {
      await fillDocxTemplate(file, values)
      success.push(file.name)
    } catch (err) {
      errors.push({
        name: file.name,
        message: err instanceof Error ? err.message : 'Неизвестная ошибка',
      })
    }
  }

  return { success, errors }
}
