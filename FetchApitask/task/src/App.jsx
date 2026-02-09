

import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import ProductItem from './components/ProductItem'
import Toaster from './components/Toaster'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Loader from './components/Loader'

function App() {
  const [appLoading, setAppLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  if (appLoading) {
    return <Loader />;
  }

  return (
    <>
    <BrowserRouter>
     <Header />

     <Toaster /> 
      <Routes>
          <Route path='/' element={<ProductList />} />
          <Route path='/productItem/:id' element={<ProductItem />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
