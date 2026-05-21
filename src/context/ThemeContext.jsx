import { createContext, useMemo, useState } from 'react'

const ThemeContext = createContext({ mode: 'light', toggle: () => {} })

const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState('light')

  const value = useMemo(
    () => ({
      mode,
      toggle: () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
    }),
    [mode]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export { ThemeContext, ThemeProvider }
