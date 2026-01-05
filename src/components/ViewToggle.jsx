import React from 'react'

export default function ViewToggle({ view, setView }) {
  return (
    <div className="inline-flex rounded-md bg-white border border-slate-200 shadow-sm">
      <button
        aria-pressed={view === 'list'}
        onClick={() => setView('list')}
        className={`px-3 py-2 text-sm ${view === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}
      >
        List
      </button>
      <button
        aria-pressed={view === 'card'}
        onClick={() => setView('card')}
        className={`px-3 py-2 text-sm ${view === 'card' ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}
      >
        Cards
      </button>
    </div>
  )
}
