'use client'

import React, { useEffect, useState } from 'react'
import { BsSun,BsMoon } from 'react-icons/bs'

type Theme = "light" | "dark"

const Themer = () => {
    const [theme,setTheme]=useState<Theme>('light')


const toggleTheme =()=>{
    if (theme === "light"){
        setTheme("dark")
        window.localStorage.setItem("theme","dark")
        document.documentElement.classList.add('dark')
    }else{
        setTheme("light")
        window.localStorage.setItem("theme","light")
        document.documentElement.classList.remove('dark')
    }
}

    useEffect(()=>{
        const localTheme = window.localStorage.getItem('theme') as Theme | null

        if(localTheme){
            setTheme(localTheme)
if(localTheme==='dark'){
    document.documentElement.classList.add('dark')
}

        }else if (window.matchMedia('(prefers-color-scheme:dark)').matches){
            setTheme('dark')
            document.documentElement.classList.add('dark')
        }
    },[])


  return (
    <button
    type="button"
    aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    className="fixed bottom-5 right-5 bg-white/80 w-[3rem] h-[3rem] backdrop-blur-[0.5rem] border border-white/40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 dark:border-gray-700"
    onClick={toggleTheme}
  >
    {/* Show the theme the button switches to. */}
    {theme === "light" ? <BsMoon /> : <BsSun />}
  </button>
  )
}

export default Themer