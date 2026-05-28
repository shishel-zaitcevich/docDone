import { forwardRef, type InputHTMLAttributes } from 'react'
import styles from './Field.module.scss'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
  required?: boolean
}

const Field = forwardRef<HTMLInputElement, FieldProps>(
  ({ label, error, hint, required, className = '', ...props }, ref) => (
    <div className={styles.wrapper}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <input
        ref={ref}
        className={`${styles.input} ${error ? styles.error : ''} ${className}`}
        {...props}
      />
      {hint && !error && <span className={styles.hint}>{hint}</span>}
      {error && <span className={styles.errorMsg}>{error}</span>}
    </div>
  )
)
Field.displayName = 'Field'

export default Field
