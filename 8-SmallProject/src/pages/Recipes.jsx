import React from 'react'

import { useContext } from 'react'

import { Data } from '../context/DataContext'
import { data, NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const Recipes = () => {


  let recipes = useContext(Data)
  let [recipedata, setrecipedata] = recipes;
  // let Navigate=useNavigate();

  useEffect(() => {
    let lsdata = JSON.parse(localStorage.getItem('recipeData'));
    if (lsdata) {
      setrecipedata(lsdata);
    }
  },[])



  let recipecards = recipedata.map((recipe) => {
    return (
      <NavLink to={`/singleRacipe/${recipe.id}`} key={recipe.id} className=' hover:scale-105 duration-90 hover:cursor-pointer  w-[30vw] '>
        <div className='bg-gray-100 w-[30vw] p-3 rounded-2xl hover:bg-gray-300 '>
          <img className='w-full h-[70%] rounded '
            src={`${recipe.image}`} alt="Image no found" />
          <h1 className='text-3xl px-2 text-center' >{recipe.title}</h1>
          {/* <h3>Shafe{recipe1.chefName} </h3> */}

          <div className='text-2xl  flex justify-between flex-wrap px-2'>
            <h3 className='text- px-2 font-serif'>{recipe.category}</h3>
            <span className='font-thin border-b'>{recipe.chef}</span>
          </div>
          <p className='px-3 text-gray-900 font-'>{recipe.description} <span className='text-blue-700 hover:cursor-pointer active:text-red-300'>...more</span> </p>

        </div>
      </NavLink>
    )
  })


  return (
    <div className='flex m-3 flex-wrap gap-5 justify-center'>
      {recipecards}
    </div>
  )
}

export default Recipes

