import React, { useEffect } from 'react'
import { useContext } from 'react'
import { Data } from '../context/DataContext'
// import { data } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {nanoid} from 'nanoid'




const CreateRacipe = () => {
    let Navigate=useNavigate();
    let [recipedata, setrecipedata] = useContext(Data)
    // localStorage.clear();

    


    let SubmitHandler = (formdata) => {
        formdata.id=nanoid();
        

        let copy=[...recipedata];

        copy.push(formdata);


        localStorage.setItem('recipeData',JSON.stringify(copy));

        let lsdata=JSON.parse(localStorage.getItem('recipeData'));
        setrecipedata(lsdata);


        // setrecipedata();


        // setrecipedata([...recipedata,formdata])
        // console.log(recipedata);
        // console.log(formdata.image)
        
        reset();
        Navigate("/recipes");
    }
    

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    return (
        <div className='bg-gray-500 flex justify-center p-4 m-4 rounded-2xl h-fit'>
            <form onSubmit={handleSubmit(SubmitHandler)} action="" className='bg-gray-400 rounded-4xl w-[80%] p-5 '>
                <h1 className='text-5xl mb-4 font-serif text-center'>Create Recipe </h1>
                <div className='bg-gray-300 mb-3 p-1.5 rounded w-full flex '>
                    <label htmlFor="title" className='text-3xl font-thin px-2 w-[20%]  text-center'>Racipe Title:</label>
                    <input {...register("title", { required: "title is empty !" })} type="text" placeholder='Racipe title...' id='title' className='text-3xl  p-1 w-[80%] outline-none border-b-2' />
                </div>
                {<small className='block text-2xl text-red-700 mb-3'>{errors?.title?.message}</small>}


                <div className='bg-gray-300 mb-3 p-1.5 rounded flex '>
                    <label htmlFor="chefname" className='text-3xl font-thin px-2 w-[20%] text-center' >Chef Name:</label>
                    <input {...register("chef", { required: "chefname is empty" })} type="text" placeholder='chef name...' id='chefname' className='text-3xl p-1 w-[80%] outline-none border-b-2' />
                </div>
                {<small className='block text-2xl text-red-700 mb-3'>{errors?.chef?.message}</small>}


                <div className='bg-gray-300 mb-3 p-1.5 rounded flex '>
                    <label htmlFor="description" className='text-3xl font-thin px-2 w-[20%] text-center' >Description : </label>

                    {/* <input {...register("desc",{required:"desc is empty"})} type='text'  name="" id="description" placeholder='recipe description...' className=''/> */}

                    <input type="text"  {...register("description", { required: "desc is empty!" })} placeholder='write description...' className='text-3xl p-1 w-[80%] outline-none border-b-2 ' />

                </div>
                {<small className='block text-2xl text-red-700 mb-3'>{errors?.description?.message}</small>}


                <div className='bg-gray-300 mb-3 p-1.5 rounded flex '>
                    <label htmlFor="imgsrc" className='text-3xl w-[20%] font-thin px-2 text-center' >Image:</label>
                    <input {...register("image", { required: "imgsrc is empty!" })} type="text" id='imgsrc' placeholder='image link...' className='text-3xl p-1 w-[80%] outline-none border-b-2' />
                </div>
                {<small className='block text-2xl text-red-700 mb-3'>{errors?.image?.message}</small>}

                <div className='bg-gray-300 mb-3 p-1.5 rounded flex '>
                    <label htmlFor="imgsrc" className='text-3xl w-[20%] font-thin px-2 text-center' >Cetegory:</label>
                    <select {...register("cetegory", { required: "chose food cetegory!" })} className='text-3xl p-1 w-[80%] outline-none border-b-2' >
                        <option className='' value="">chose food cetegory</option>
                        <option value="denner"> 1:Denner</option>
                        <option value="breakfast">2:Break Fast</option>
                        <option value="snaks">3:Snaks</option>
                    </select>
                </div>
                {<small className='block text-2xl text-red-700 mb-3'>{errors?.cetegory?.message}</small>}


                <div className='flex justify-center'>
                    <button type='submit' className='text-2xl text-center text-red-500  bg-gray-800 p-2 px-6 rounded active:scale-97 hover:cursor-pointer'>Submit</button>
                </div>


            </form>
        </div>
    )
}

export default CreateRacipe