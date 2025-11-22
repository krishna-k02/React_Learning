import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component'
import useInfiniteProducts from '../utils/useInfiniteProducts'

const Products = () => {

  let { products, hasmore, getproducts } = useInfiniteProducts();

  console.log(products)




  useEffect(() => {
    getproducts();

  }, [])




  let renderproduct = products.map((product) => {
    return (
      <NavLink to={`/showsingleproduct/${product.id}`} key={product.id} className='w-[30%] h-[80vh]   p-2 border m-2 mt-7 rounded bg-gray-900 text-white hover:scale-102 transition duration-95 hover:cursor-pointer hover:shadow-gray-500 shadow-2xl'>
        <img src={product.image} alt="Image not found" className=' w-[100%] h-[40%] object-fill' />
        <div className='mb-2'>
          <h1 className='text-2xl text-center font-bold'>{product.title.slice(0, 40)}</h1>
          <p className='text-2xl font-light mb-1'>category : <span className='font-thin' >{product.category} </span></p>
        </div>
        <div className='flex w-[50%]  justify-between mb-4'>
          <p className='border rounded px-4 '> ☆ {product.rating.rate}/5 </p>
          <p className='border rounded px-4 '>{product.rating.count} </p>
        </div>

        <p className='text-lg text-gray-300 mb-3'>{product.description.slice(0, 100)} </p>

        <div className='flex justify-between  '>
          <p className=' border-b-2 border-gray-500 px-3 text-2xl font-serif'>Price: ${product.price} </p>
          <button className='px-3 text-lg border rounded mr-3 bg-gray-600 hover:bg-gray-800 hover:cursor-pointer hover:text-blue-500 hover:scale-105 active:scale-100'>Add to cart</button>

        </div>

      </NavLink>

    )
  })


  return (
    <InfiniteScroll
      dataLength={products.length}
      next={getproducts}
      hasMore={hasmore}
      loader={<p>Loading...</p>}
      endMessage={<p>Great All products have seen</p>}
    >
      <div className='  w-[100%] flex flex-wrap justify-center'>
        {renderproduct}
      </div>
    </InfiniteScroll>

  )
}

export default Products


// <div key={product.id} className='w-1/4 p-2 border m-5 h-fit rounded bg-gray-900 text-white'>
//       <div className='mb-2'>
//         <img src={product.image} alt="Image not found" className='' />
//         <h1 className='text-2xl text-center font-bold'>{product.title}</h1>
//         <p className='text-2xl font-light mb-1'>category : <span className='font-thin' >{product.category} </span></p>
//       </div>
//       <div className='flex w-[50%]  justify-between mb-4'>
//         <p className='border rounded px-4 '> ☆ {product.rating.rate}/5 </p>
//         <p className='border rounded px-4 '>{product.rating.count} </p>
//       </div>

//       <p className='text-lg text-gray-300 mb-3'>{product.description.slice(0, 200)} </p>

//       <div className='flex justify-between  '>
//         <p className=' border-b-2 border-gray-500 px-3 text-2xl font-serif'>Price: ${product.price} </p>
//         <button className='px-3 text-lg border rounded mr-3 bg-gray-600 hover:bg-gray-800 hover:cursor-pointer hover:text-blue-500 hover:scale-105 active:scale-100'>Add to cart</button>

//       </div>

//     </div>











