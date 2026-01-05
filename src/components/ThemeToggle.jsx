import React from 'react'

export default function ThemeToggle({ theme, setTheme }) {
  const toggle = () => setTheme((t) => (t === 'default' ? 'blue' : 'default'))

  const isBlue = theme === 'blue'

  return (
    <button
      onClick={toggle}
      aria-pressed={isBlue}
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm border ${isBlue ? 'bg-blue-400 text-white border-blue-500' : 'bg-white text-black border-slate-200'}`}
      title="Toggle theme"
    >
      {isBlue ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 4.22a1 1 0 011.42 0L6.64 5.22A1 1 0 115.22 6.64L4.22 5.64a1 1 0 010-1.42zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zm8 6a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM15.78 4.22a1 1 0 010 1.42l-1 1a1 1 0 11-1.42-1.42l1-1a1 1 0 011.42 0zM17 9a1 1 0 100 2h1a1 1 0 100-2h-1zM5.64 13.36a1 1 0 011.42 0L8.36 14.7a1 1 0 11-1.42 1.42l-1.3-1.3a1 1 0 010-1.46zM14.36 13.36a1 1 0 010 1.42l-1 1a1 1 0 11-1.42-1.42l1-1a1 1 0 011.42 0zM10 5a5 5 0 100 10 5 5 0 000-10z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
        </svg>
      )}

      <span className="text-sm">{isBlue ? 'Blue' : 'Light'}</span>
    </button>
  )
}
