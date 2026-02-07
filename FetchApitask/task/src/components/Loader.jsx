import React, { useState } from 'react'
import {BounceLoader} from 'react-spinners'

const Loader = () => {

  return (
    <>

    <div className="app-loader d-flex align-items-center justify-content-center vh-100 vw-100 flex-column">
        <BounceLoader
            color="#a1ff9f"
            loading
            size={150}
        />
        <h2>Welcome To Our Shop</h2> 
    </div>

    </>
  )
}

export default Loader
