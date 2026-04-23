import { useState } from 'react'
import SubjectList from './SubjectList'
import styles from './LevelCard.module.css'

const LEVEL_COLORS = {
  3: styles.l3,
  4: styles.l4,
  5: styles.l5,
  6: styles.l6,
  7: styles.l7,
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

  const tabList = []
  tabList.push({ id: 'all', label: `All (${courses.length})`, subjects: courses })
  tabList.push({ id: 'pass', label: `Passed (${passed.length})`, subjects: passed })
  if (failed.length) tabList.push({ id: 'fail', label: `Failed (${failed.length})`, subjects: failed })
  if (resit.length) tabList.push({ id: 'resit', label: `Resit (${resit.length})`, subjects: resit })

  const activeSubjects = (tabList.find(t => t.id === tab) || tabList[0]).subjects

  return (
    <div className={styles.card}>
      <button className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={`${styles.badge} ${LEVEL_COLORS[level] || styles.l3}`}>L{level}</div>
        <span className={styles.title}>Level {level}</span>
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
