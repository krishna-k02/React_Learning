import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { nanoid } from 'nanoid'
import asyncRegisterUser from '../stores/Action/UserAction'
import {useDispatch} from 'react-redux'

const Register = () => {
    let Navigate = useNavigate();
    let Dispatch=useDispatch();

    let {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    let submithandle = (userdata) => {
        userdata.id = nanoid();
        userdata.cart=[];
        userdata.isAdmin=false;
        console.log(userdata);
        Dispatch(asyncRegisterUser(userdata))

        Navigate('/login');
        reset()
    }

    return (
        <div className='  h-screen flex justify-center mt-4'>
            <form onSubmit={handleSubmit(submithandle)} action="" className=' w-1/2 h-fit rounded-2xl bg-gray-700 mt-8 p-10 flex flex-col font-mono hover:scale-102 transition duration-90 shadow-2xl hover:shadow-gray-600'>
                <h1 className='text-3xl m-1 text-center'>Create Account</h1>
                <input {...register("name", { required: "-> name is empty !" })} type="text" placeholder='Full-Name' className='text-2xl outline-0 border-b p-2 transition  hover:border-blue-500' />
                {<small className='text-red-500'>{errors?.name?.message}</small>}
                <input {...register("email", { required: "-> email is empty !" })} type="email" placeholder='email' className='text-2xl outline-0 border-b p-2 transition  hover:border-blue-500' />
                {<small className='text-red-500'>{errors?.email?.message}</small>}
                <input {...register("password", { required: "-> password name is empty !" })} type="password" placeholder='********' className='text-2xl outline-0 border-b p-2 transition  hover:border-blue-500' />
                {<small className='text-red-500'>{errors?.password?.message}</small>}
                <button type="submit" className=' p-2 text-2xl bg-gray-600 mt-3 rounded-2xl hover:bg-gray-800 hover:cursor-pointer'>Register</button>
                <p className='p-1 mt-2 text-lg'>I have already accout {`->`} <span onClick={() => { Navigate('/login') }} className='text-blue-500 p-2 hover:cursor-pointer hover:bg-gray-800 hover:rounded'>Login</span></p>
            </form>

        </div>
    )
}

export default Register