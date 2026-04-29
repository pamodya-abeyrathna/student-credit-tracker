import { useState } from 'react'
import SubjectList from './SubjectList'
import styles from './LevelCard.module.css'

const LEVEL_COLORS = {
  3: styles.l3,
  4: styles.l4,
  5: styles.l5,
  6: styles.l6,
  7: styles.l7,
  null: styles.lOther,
}

export default function LevelCard({ level, courses }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('all')

  const passed = courses.filter(c => c.outcome === 'pass')
  const failed = courses.filter(c => c.outcome === 'fail')
  const resit = courses.filter(c => c.outcome === 'resit')
  const passCredits = passed.reduce((s, c) => s + c.credits, 0)
  const failCredits = failed.reduce((s, c) => s + c.credits, 0)
  const resitCredits = resit.reduce((s, c) => s + c.credits, 0)

  const tabList = [
    { id: 'all', label: `All (${courses.length})`, subjects: courses },
    { id: 'pass', label: `Passed (${passed.length})`, subjects: passed },
    ...(failed.length ? [{ id: 'fail', label: `Failed (${failed.length})`, subjects: failed }] : []),
    ...(resit.length ? [{ id: 'resit', label: `Resit (${resit.length})`, subjects: resit }] : []),
  ]

  const activeSubjects = (tabList.find(t => t.id === tab) || tabList[0]).subjects

  const badgeClass = level === null ? styles.lOther : (LEVEL_COLORS[level] || styles.l3)
  const badgeLabel = level === null ? '?' : `L${level}`
  const cardTitle = level === null ? 'Other / Unrecognised Code' : `Level ${level}`

  return (
    <div className={styles.card}>
      <button className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={`${styles.badge} ${badgeClass}`}>{badgeLabel}</div>
        <span className={styles.title}>{cardTitle}</span>
        <div className={styles.pills}>
          <span className={styles.passPill}>{passCredits} cr · {passed.length} passed</span>
          {failed.length > 0 && <span className={styles.failPill}>{failCredits} cr · {failed.length} failed</span>}
          {resit.length > 0 && <span className={styles.resitPill}>{resitCredits} cr · {resit.length} resit</span>}
        </div>
        <svg
          className={`${styles.chevron} ${open ? styles.open : ''}`}
          width="14" height="14" viewBox="0 0 14 14" fill="none"
        >
          <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div className={styles.body}>
          <div className={styles.tabs}>
            {tabList.map(t => (
              <button
                key={t.id}
                className={`${styles.tab} ${tab === t.id ? styles.activeTab : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <SubjectList subjects={activeSubjects} />
        </div>
      )}
    </div>
  )
}
