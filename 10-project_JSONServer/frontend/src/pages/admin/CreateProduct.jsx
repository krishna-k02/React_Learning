import React from 'react'
import { Form } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axiosInstance from '../../api/Axios'

const CreateProduct = () => {
    let {
        register,
        handleSubmit,
        reset,
        formState:{errors},
    }=useForm();

    let submitHandler= async (product)=>{
        console.log(product);
        let data= await axiosInstance.post('/products',product);
        console.log(data.data);

        reset();

    }

  return (
   <div className='  h-screen flex justify-center mt-5' >
    <form onSubmit={handleSubmit(submitHandler)} action='' className='bg-gray-700 w-1/2 h-fit mt-5 flex flex-col p-5 text-2xl rounded-2xl  '>
        <h1 className='text-3xl text-center mb-5 font-semibold'>Create Product</h1>
        <input type="text" {...register("title",{required:'title is empty'})} placeholder='title...' className='outline-none border rounded p-1 mb-2' />
        {<small className='font-thin mb-4 text-red-500'>{errors?.title?.message}</small>}

        <input type="number" {...register("price",{required:'price is empty'})} placeholder='price...' className='outline-none border rounded p-1 mb-2'/>
        {<small  className='font-thin mb-4 text-red-500'>{errors?.price?.message}</small>}

        <textarea type="text" {...register("description",{required:'description is empty'})} placeholder='write descriptions' className='outline-none border rounded p-1 mb-2'></textarea>
        {<small  className='font-thin mb-4 text-red-500'>{errors?.description?.message}</small>}

        <input type="text" {...register("category",{required:'category is empty'})} placeholder='category' className='outline-none border rounded p-1 mb-2'/>
        {<small className='font-thin mb-4 text-red-500'>{errors?.category?.message}</small>}

        <input type="url" {...register("imageurl",{required:'imageurl is empty'})} placeholder='image-url' className='outline-none border rounded p-1 mb-2'/>
        {<small className='font-thin mb-4 text-red-500' >{errors?.imageurl?.message}</small>}

        <button type='submit' className='border rounded-3xl bg-blue-600 hover:bg-blue-700 hover:cursor-pointer hover:scale-102'>Submit</button>
    </form>
   </div>
  )
}

export default CreateProduct


// "id": 3,
//     "title": "Mens Cotton Jacket",
//     "price": 55.99,
//     "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
//     "rating": {
//       "rate": 4.7,
//       "count": 500
//     }