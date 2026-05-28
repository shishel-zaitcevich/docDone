'use client'

import { useState } from 'react'
import styles from './Section.module.scss'

interface SectionProps {
  title: string
  icon: string
  children: React.ReactNode
  defaultOpen?: boolean
}

export default function Section({ title, icon, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={styles.section}>
      <div className={styles.header} onClick={() => setOpen((v) => !v)}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.title}>{title}</span>
        <span className={`${styles.chevron} ${open ? styles.open : ''}`}>▾</span>
      </div>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  )
}
