import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ShowSinglePruduct = () => {

  let showproductid = useParams();
  // console.log(product.id);
  let products = useSelector((state) => { return state.productSl.data })
  console.log(products)
  let user=JSON.parse(localStorage.getItem("user"))
  // let products=useSelector((state)=>{ console})
  // console.log(products)

  let product = products.find((product) => {
    return product.id == showproductid.id
  })
  //  console.log(product)


  return (
    // <div>
      <div key={product.id} className='w-full  flex justify-between gap-3   p-2 border m-2 mt-7 rounded bg-gray-900 text-white '>
        {/* <img src={product.image} alt="Image not found" className='  w-auto h-[100%] object-fill' /> */}
        <div className='w-[50%] h-[100%] p-3 '>
        <img src={product.image} alt="Image not found" className='rounded ' />

        </div>
        <div className='bg-gray-500 pt-3 mt-3  p-6 rounded w-[70%]'>
          <div className='mb-2'>
            <h1 className='text-3xl text-center font-bold'>{product.title }</h1>
            <p className='text-3xl font-light mb-1 mt-5'>category : <span className='font-thin' >{product.category} </span></p>
          </div>
          <div className='flex w-[50%]  justify-between mb-4 mt-5'>
            <p className='border rounded px-4 '> ☆ {product.rating.rate}/5 </p>
            <p className='border rounded px-4 '>{product.rating.count} </p>
          </div>

          <p className='text-lg text-gray-300 mb-3'>{product.description } </p>

          <div className=''>
            <p className=' border-b-2 border-gray-500 px-1 text-2xl font-serif'>Price: ${product.price} </p>
            <div className='flex  gap-5'>
            <button className='px-3 text-lg border rounded  mt-4 bg-gray-800 hover:bg-gray-900 hover:cursor-pointer hover:text-blue-500 hover:scale-105 active:scale-100'>Add to cart</button>
            {user?user.isAdmin?<button className='px-3 text-lg border rounded  mt-4 bg-gray-800 hover:bg-gray-900 hover:cursor-pointer hover:text-blue-300 hover:scale-105 active:scale-100'>Update Product</button>:'':''}
            {user?user.isAdmin?<button className='px-3 text-lg border rounded  mt-4 bg-gray-800 hover:bg-gray-900 hover:cursor-pointer hover:text-red-500 hover:scale-105 active:scale-100'>Delete </button>:'':''}
            </div>
          </div>
        </div>

      </div>
    // </div>
  )
}

export default ShowSinglePruduct;
// export const  {showproduct}=ShowSinglePruduct();
