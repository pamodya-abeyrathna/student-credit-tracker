import styles from './SummaryCards.module.css'

export default function SummaryCards({ courses }) {
  const passed = courses.filter(c => c.outcome === 'pass')
  const failed = courses.filter(c => c.outcome === 'fail')
  const resit = courses.filter(c => c.outcome === 'resit')
  const passCredits = passed.reduce((s, c) => s + c.credits, 0)
  const failCredits = failed.reduce((s, c) => s + c.credits, 0)
  const resitCredits = resit.reduce((s, c) => s + c.credits, 0)
  const passRate = courses.length ? Math.round(passed.length / courses.length * 100) : 0

  return (
    <div className={styles.grid}>
      <div className={`${styles.card} ${styles.blue}`}>
        <div className={styles.label}>Credits passed</div>
        <div className={styles.value}>{passCredits}</div>
        <div className={styles.sub}>{passed.length} subjects</div>
      </div>
      <div className={`${styles.card} ${styles.red}`}>
        <div className={styles.label}>Credits failed</div>
        <div className={styles.value}>{failCredits}</div>
        <div className={styles.sub}>{failed.length} subjects</div>
      </div>
      <div className={`${styles.card} ${styles.amber}`}>
        <div className={styles.label}>Resit pending</div>
        <div className={styles.value}>{resitCredits}</div>
        <div className={styles.sub}>{resit.length} subjects</div>
      </div>
      <div className={`${styles.card} ${styles.green}`}>
        <div className={styles.label}>Pass rate</div>
        <div className={styles.value}>{passRate}%</div>
        <div className={styles.bar}>
          <div className={styles.barFill} style={{ width: `${passRate}%` }} />
        </div>
      </div>
    </div>
  )
}
