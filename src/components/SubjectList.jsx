import styles from './SubjectList.module.css'

function outcomeClass(outcome) {
  if (outcome === 'pass') return styles.pass
  if (outcome === 'resit') return styles.resit
  return styles.fail
}

function gradeLabel(c) {
  if (c.outcome === 'resit') return 'Resit'
  return c.grade || 'FA'
}

export default function SubjectList({ subjects }) {
  if (!subjects.length) {
    return <div className={styles.empty}>No subjects in this category</div>
  }

  return (
    <ul className={styles.list}>
      {subjects.map((c, i) => (
        <li key={c.code + i} className={styles.item}>
          <span className={`${styles.dot} ${outcomeClass(c.outcome)}`} />
          <div className={styles.main}>
            <div className={styles.top}>
              <span className={styles.code}>{c.code}</span>
              {c.altCodes && c.altCodes.length > 0 && (
                <span className={styles.altCode}>also: {c.altCodes.join(', ')}</span>
              )}
              {c.mergedName && (
                <span className={styles.mergedTag}>curriculum change</span>
              )}
            </div>
            <div className={styles.name}>{c.name || '—'}</div>
            {c.totalAttempts > 1 && (
              <div className={styles.attempts}>{c.totalAttempts} total attempts</div>
            )}
          </div>
          <span className={`${styles.badge} ${outcomeClass(c.outcome)}`}>
            {gradeLabel(c)}
          </span>
        </li>
      ))}
    </ul>
  )
}
