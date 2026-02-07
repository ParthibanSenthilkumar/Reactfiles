

import { useEffect, useState } from 'react'
import './App.css'
import Loader from './components/Loader'
import Header from './components/Header'
import ProductList from './components/ProductList'
import ProductItem from './components/ProductItem'
import Toaster from './components/Toaster'
import {BrowserRouter,Routes,Route} from 'react-router-dom'

function App() {

let [isloading,setLoading]=useState(true)

useEffect(()=>{
  setTimeout(()=>{
    setLoading(false)
  },3000)
},[])

  return (
    <>
    <BrowserRouter>
          <Header />
    
     <Toaster /> 
      {isloading ? <Loader />
      :<Routes>
          <Route path='/' element={<ProductList />} />
          <Route path='/productItem' element={<ProductItem />} />
        </Routes>}
      </BrowserRouter>
    </>
  )
}

export default App
