import { useState } from 'react'
import * as XLSX from 'xlsx'
import UploadZone from './components/UploadZone'
import Dashboard from './components/Dashboard'
import { parseRows, resolveSubjects } from './utils/parser'
import styles from './App.module.css'

export default function App() {
  const [courses, setCourses] = useState(null)
  const [filename, setFilename] = useState('')
  const [error, setError] = useState('')

  function handleFile(file) {
    setError('')
    const reader = new FileReader()
    reader.onload = e => {
      try {
        const wb = XLSX.read(e.target.result, { type: 'array' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 })
        const raw = parseRows(data)
        if (!raw) {
          setError('Could not find a "Course Code" column. Please check your Excel file format.')
          return
        }
        const resolved = resolveSubjects(raw)
        setCourses(resolved)
        setFilename(file.name)
      } catch (err) {
        setError('Failed to read the file. Make sure it is a valid .xlsx or .xls file.')
      }
    }
    reader.readAsArrayBuffer(file)
  }

  function handleReset() {
    setCourses(null)
    setFilename('')
    setError('')
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Student credit analyzer</h1>
          <p className={styles.subtitle}>Upload your academic record Excel file (.xlsx / .xls)</p>
        </header>

        {error && (
          <div className={styles.error}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="8" cy="11" r="0.75" fill="currentColor"/>
            </svg>
            {error}
          </div>
        )}

        {!courses ? (
          <UploadZone onFile={handleFile} />
        ) : (
          <Dashboard courses={courses} filename={filename} onReset={handleReset} />
        )}
      </div>
    </div>
  )
}
