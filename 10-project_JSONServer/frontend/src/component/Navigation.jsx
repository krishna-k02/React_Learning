import React from 'react'

import { NavLink } from 'react-router-dom'


const Navigation = () => {

  
  let currentuser =JSON.parse(localStorage.getItem('user')) ;
  // localStorage.clear()

  
    // console.log(currentuser);

  return (
    <div className='text-2xl w-full flex-wrap flex justify-around pt-3 border rounded pb-2'>
      <div></div>
      {currentuser ?
        <>
          <div className=' flex justify-center gap-5 px-4  '>
            <NavLink to={'/'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Home</NavLink>
            <NavLink to={'/about'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >About</NavLink>
            <NavLink to={'/products'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Products</NavLink>
            <NavLink to={'/services'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Services</NavLink>
            {currentuser?currentuser.isAdmin?<NavLink to={'/createproduct'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Create Product</NavLink>:'':''}
          </div>
          <div className=' flex gap-5'>
            <NavLink to={`/userprofile`} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border  hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Profile</NavLink>
            <NavLink to='/usercart' className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border-b hover:border-blue-400  px-2  rounded hover:text-blue-400 '}>Cart</NavLink>
          </div>
        </>
        :
        <>
          <div className=' flex justify-center gap-5 px-4 flex-wrap '>
            <NavLink to={'/'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Home</NavLink>
            <NavLink to={'/about'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >About</NavLink>
            <NavLink to={'/services'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Services</NavLink>
            <NavLink to={'/products'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'} >Products</NavLink>
          </div>
          <div>
            <NavLink to={'./register'} className={(ev) => ev.isActive ? ' border hover:border-blue-400  px-2  rounded hover:text-blue-400 text-blue-400 ' : 'border border-transparent hover:border-blue-400  px-2  rounded hover:text-blue-400'}  >Login/Register</NavLink>

          </div>
          </>
          
      }

    </div>
  )
}

export default Navigation