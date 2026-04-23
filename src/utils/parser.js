// Get level from course code: EEI3346 → level 3 (first digit)
export function getLevel(code) {
  const m = (code || '').trim().toUpperCase().match(/^[A-Z]{2,4}(\d)\d{3}$/)
  return m ? parseInt(m[1]) : null
}

// Get credits from course code: EEI3346 → 4 credits (second digit)
export function getCredits(code) {
  const m = (code || '').trim().toUpperCase().match(/^[A-Z]{2,4}\d(\d)\d{2}$/)
  return m ? parseInt(m[1]) : 3
}

// Normalise subject name for comparison (strip punctuation, lowercase, collapse spaces)
export function normName(n) {
  return (n || '')
    .toString()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
}

// Parse raw Excel rows into structured records
export function parseRows(rows) {
  let hRow = -1
  for (let i = 0; i < Math.min(6, rows.length); i++) {
    if (rows[i].some(c => (c || '').toString().toLowerCase().includes('course code'))) {
      hRow = i
      break
    }
  }
  if (hRow === -1) return null

  const h = rows[hRow].map(c => (c || '').toString().toLowerCase())
  const ci = h.findIndex(x => x.includes('course code'))
  const ni = h.findIndex(x => x.includes('course name'))
  const si = h.findIndex(x => x.includes('progress'))
  const gi = h.findIndex(x => x.includes('grade'))
  const yi = h.findIndex(x => x.includes('year') || x.includes('offered'))
  const ai = h.findIndex(x => x.includes('attempt'))

  const raw = []
  for (let i = hRow + 1; i < rows.length; i++) {
    const r = rows[i]
    const code = (r[ci] || '').toString().trim()
    if (!code) continue
    raw.push({
      code,
      name: ni >= 0 ? (r[ni] || '').toString().trim() : '',
      status: si >= 0 ? (r[si] || '').toString().trim() : '',
      grade: gi >= 0 ? (r[gi] || '').toString().trim() : '',
      year: yi >= 0 ? (r[yi] || '').toString().trim() : '',
      attempts: ai >= 0 ? parseInt(r[ai]) || 0 : 1,
    })
  }
  return raw
}

// Resolve raw rows into one record per unique subject (handling repeats + curriculum changes)
export function resolveSubjects(raw) {
  // Step 1: group rows by course code
  const byCode = {}
  raw.forEach(r => {
    if (!byCode[r.code]) byCode[r.code] = []
    byCode[r.code].push(r)
  })

  // Step 2: per-code outcome
  const codeSummaries = {}
  Object.keys(byCode).forEach(code => {
    const entries = byCode[code]
    const name = (entries.find(e => e.name) || {}).name || ''
    const level = getLevel(code)
    const credits = getCredits(code)
    const hasPass = entries.some(e => e.status.toLowerCase() === 'pass')
    const hasResit = entries.some(e => e.status.toLowerCase() === 'resit')

    let outcome, grade, year
    if (hasPass) {
      const pe = entries.find(e => e.status.toLowerCase() === 'pass')
      outcome = 'pass'; grade = pe.grade; year = pe.year
    } else if (hasResit) {
      const re = [...entries].reverse().find(e => e.status.toLowerCase() === 'resit')
      outcome = 'resit'; grade = re.grade || 'RX'; year = re.year
    } else {
      const le = entries[entries.length - 1]
      outcome = 'fail'; grade = le.grade || 'FA'; year = le.year
    }

    codeSummaries[code] = {
      code, name, normName: normName(name), level, credits,
      outcome, grade, year, totalAttempts: entries.length,
    }
  })

  // Step 3: group by normalised name — handle curriculum code changes
  const nameGroups = {}
  Object.values(codeSummaries).forEach(s => {
    const key = s.normName || s.code
    if (!nameGroups[key]) nameGroups[key] = []
    nameGroups[key].push(s)
  })

  const resolved = []
  Object.values(nameGroups).forEach(group => {
    if (group.length === 1) {
      resolved.push({ ...group[0], altCodes: [], mergedName: false })
      return
    }
    // Merge — if any code passed, whole subject = passed
    const hasPass = group.some(g => g.outcome === 'pass')
    const hasResit = group.some(g => g.outcome === 'resit')

    let canonical
    if (hasPass) canonical = group.find(g => g.outcome === 'pass')
    else if (hasResit) canonical = group.find(g => g.outcome === 'resit')
    else canonical = group[group.length - 1]

    const finalOutcome = hasPass ? 'pass' : hasResit ? 'resit' : 'fail'
    const altCodes = group.filter(g => g.code !== canonical.code).map(g => g.code)
    const totalAttempts = group.reduce((s, g) => s + g.totalAttempts, 0)

    resolved.push({
      ...canonical,
      outcome: finalOutcome,
      altCodes,
      totalAttempts,
      mergedName: true,
    })
  })

  return resolved
}
