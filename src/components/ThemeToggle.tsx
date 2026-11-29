import { useEffect, useState } from 'react'
import { useTheme } from '../theme'
import { SunIcon, MoonIcon } from './icons'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      className={'float-toggle' + (show ? ' show' : '')}
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
    >
      {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
    </button>
  )
}
