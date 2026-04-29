import SummaryCards from './SummaryCards'
import LevelCard from './LevelCard'
import styles from './Dashboard.module.css'

const LEVELS = [3, 4, 5, 6, 7]

export default function Dashboard({ courses, filename, onReset }) {
  const merged = courses.filter(c => c.mergedName).length
  const unknownLevel = courses.filter(c => c.level === null)

  return (
    <div className={styles.wrapper}>
      <div className={styles.fileInfo}>
        <span className={styles.filename}>{filename}</span>
        <span className={styles.meta}>
          {courses.length} unique subjects
          {merged > 0 && ` · ${merged} curriculum-merged`}
        </span>
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}><span className={styles.dPass} />Passed</div>
        <div className={styles.legendItem}><span className={styles.dResit} />Resit pending</div>
        <div className={styles.legendItem}><span className={styles.dFail} />Failed / re-register</div>
      </div>

      <SummaryCards courses={courses} />

      <div className={styles.levels}>
        {LEVELS.map(lvl => {
          const lc = courses.filter(c => c.level === lvl)
          if (!lc.length) return null
          return <LevelCard key={lvl} level={lvl} courses={lc} />
        })}
        {unknownLevel.length > 0 && (
          <LevelCard key="other" level={null} courses={unknownLevel} />
        )}
      </div>

      <div className={styles.resetRow}>
        <button className={styles.resetBtn} onClick={onReset}>
          ← Upload another file
        </button>
      </div>
    </div>
  )
}
