'use client'

import React, { useEffect, useSyncExternalStore } from 'react'
import { BsSun, BsMoon } from 'react-icons/bs'

// The `dark` class on <html> is the source of truth; the button just reflects it.
const isDark = () => document.documentElement.classList.contains('dark')
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

const Themer = () => {
  const dark = useSyncExternalStore(subscribe, isDark, () => false)

  useEffect(() => {
    const saved = window.localStorage.getItem('theme')
    const useDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme:dark)').matches
    if (useDark) document.documentElement.classList.add('dark')
  }, [])

  const toggleTheme = () => {
    const next = !isDark()
    document.documentElement.classList.toggle('dark', next)
    window.localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 bg-white/80 w-[3rem] h-[3rem] backdrop-blur-[0.5rem] border border-white/40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 dark:border-gray-700"
      onClick={toggleTheme}
    >
      {/* Show the theme the button switches to. */}
      {dark ? <BsSun /> : <BsMoon />}
    </button>
  )
}

export default Themer
