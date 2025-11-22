import React from 'react'
import {useNavigate } from 'react-router-dom'

const Product = () => {
  let Navigate=useNavigate();
 
  let NavigateHandler=(name)=>{
      Navigate(`details/${name}`)
  }
  

  return (
    <div>
      <h1>Our Products...</h1>
      <div className='mt-3'>
        <h2 className='font-thin '>Product 1</h2>
        <button onClick={()=>NavigateHandler("Product 1")} className='text-2xl border rounded p-2 font-thin active:scale-98'>See Details</button>
      </div>
      <div className='mt-3'>
        <h2 className='font-thin '>Product 2</h2>
        <button onClick={()=>NavigateHandler("Product 2")} className='text-2xl border rounded p-2 font-thin active:scale-98'>See Details</button>
      </div>
      <div className='mt-3'>
        <h2 className='font-thin '>Product 3</h2>
        <button onClick={()=>NavigateHandler("Product 3")} className='text-2xl border rounded p-2 font-thin active:scale-98'>See Details</button>
      </div>
    </div>
  )
}

export default Product