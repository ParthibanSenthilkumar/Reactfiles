
import {  useEffect, useState } from 'react'
import Loader from './components/Loader'
import Toaster from './components/Toaster'
import './App.css'

function App() {

  let [isloader,setloader]=useState(true)

useEffect(()=>{
  setTimeout(()=>{
      setloader(false)
  },3000)
},[])


  return (
    <>
    {isloader?<Loader />:
      <Toaster />
    }
    </>
  )
}

export default App
