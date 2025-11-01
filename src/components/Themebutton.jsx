import React from 'react'
import { useTheme } from '../context/Themecontext'

function Themebutton() {

    const {theme,toggleTheme} = useTheme();
  return (
    <button onClick={toggleTheme} className='rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 p-1'>{theme === 'light' ? '🌙 Dark' : '☀️ Light'}</button>
  )
}

export default Themebutton