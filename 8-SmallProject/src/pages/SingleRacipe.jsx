import { useContext } from 'react';

import { useNavigate, useParams } from 'react-router-dom'
import { Data } from '../context/DataContext';


const SingleRacipe = () => {
  let [recipedata,setrecipedata]=useContext(Data);

  let Navigate=useNavigate();

  let passracipe=useParams();

  let recipe=recipedata.find((value)=>value.id == passracipe.id)
  console.log(recipe);
  // console.log(recipedata)


  return (
    <div className=''>
      <button onClick={()=>Navigate(-1)} className='text-2xl border rounded bg-gray-800 text-gray-300 absolute px-3 hover:cursor-pointer hover:bg-gray-700 active:scale-95'>Back</button>

      <div className='flex justify-center mt-5 '>
        <div className='flex w-[80%]  p-3 rounded-2xl bg-gray-300 '>
          <img className='w-[50%]  rounded 'src={`${recipe.image}`} alt="Image no found" />

          <div className='mb-3'>
            <h1 className='text-4xl px-2 font-serif mb-5 text-center' >{recipe.title}</h1>
            <div className='text-2xl    justify-between px-2'>
            <h3 className='text- px-5 font-serif text-gray-800 mb-2'>Type: <span className='text-black'>{recipe.category}</span></h3>
            <span className='font-mono p-5 text-gray-800'>Chef: <span>{recipe.chef}</span></span>
          </div>

          <p className='px-6 text-gray-900 mt-5'>{recipe.description}<span className='text-blue-700 hover:cursor-pointer active:text-red-300'>...more</span> </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleRacipe