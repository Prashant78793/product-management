import React from 'react'

function range(start, end) {
  const r = []
  for (let i = start; i <= end; i++) r.push(i)
  return r
}

export default function Pagination({ current = 1, totalPages = 1, onChange }) {
  if (totalPages <= 1) return null

  const handle = (n) => () => onChange(Math.max(1, Math.min(totalPages, n)))

  const visible = 5
  let start = Math.max(1, current - Math.floor(visible / 2))
  let end = Math.min(totalPages, start + visible - 1)
  if (end - start + 1 < visible) start = Math.max(1, end - visible + 1)

  return (
    <nav className="inline-flex items-center gap-2" aria-label="Pagination">
      <button onClick={handle(current - 1)} disabled={current === 1} className="px-3 py-1 rounded-md border bg-white text-sm disabled:opacity-50">Prev</button>
      {start > 1 && (
        <>
          <button onClick={handle(1)} className="px-3 py-1 rounded-md border bg-white text-sm">1</button>
          {start > 2 && <span className="px-2">…</span>}
        </>
      )}

      {range(start, end).map((p) => (
        <button key={p} onClick={handle(p)} aria-current={p === current ? 'page' : undefined} className={`px-3 py-1 rounded-md border text-sm ${p === current ? 'bg-indigo-600 text-white' : 'bg-white'}`}>
          {p}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-2">…</span>}
          <button onClick={handle(totalPages)} className="px-3 py-1 rounded-md border bg-white text-sm">{totalPages}</button>
        </>
      )}

      <button onClick={handle(current + 1)} disabled={current === totalPages} className="px-3 py-1 rounded-md border bg-white text-sm disabled:opacity-50">Next</button>
    </nav>
  )
}
