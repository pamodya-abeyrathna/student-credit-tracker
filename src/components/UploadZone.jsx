import { useRef, useState } from 'react'
import styles from './UploadZone.module.css'

export default function UploadZone({ onFile }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) onFile(file)
  }

  function handleChange(e) {
    if (e.target.files[0]) onFile(e.target.files[0])
  }

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.zone} ${dragging ? styles.dragging : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className={styles.iconWrap}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="7" y="9" width="26" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4"/>
            <path d="M13 18 L20 11 L27 18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="20" y1="11" x2="20" y2="27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <p className={styles.primary}><strong>Click to upload</strong> or drag &amp; drop</p>
        <p className={styles.secondary}>Supports .xlsx and .xls files</p>
        <button
          className={styles.btn}
          onClick={e => { e.stopPropagation(); inputRef.current.click() }}
        >
          Choose file
        </button>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls"
          style={{ display: 'none' }}
          onChange={handleChange}
        />
      </div>

      <div className={styles.legend}>
        <p className={styles.legendTitle}>How subjects are classified:</p>
        <ul>
          <li><span className={styles.dotPass} /> <strong>Passed</strong> — any row (same code or same name) has status "Pass" → counted once as passed</li>
          <li><span className={styles.dotResit} /> <strong>Resit pending</strong> — no Pass anywhere, latest attempt is "Resit" → sitting exam, not yet failed</li>
          <li><span className={styles.dotFail} /> <strong>Failed</strong> — no Pass, no Resit, all attempts Repeat/FA → must re-register</li>
          <li><span className={styles.dotMerged} /> <strong>Curriculum change</strong> — same subject name, different codes (e.g. FDE3020 → FDE3023) → treated as one subject</li>
        </ul>
      </div>
    </div>
  )
}
