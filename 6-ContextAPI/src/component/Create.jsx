import { nanoid } from "nanoid";
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify'
import { useContext} from 'react'
import { todocontext } from "./Wrapper";

const Create = () => {

    let [tododata,settododata]=useContext(todocontext);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    function submithandler(data) {

        data.iscomplete = false;
        data.id = nanoid();

        settododata([...tododata, data])
        toast.success(" todo Created ✌️")
        reset();
    }


    return (
        <div className='w-[60%]  bg-gray-600 p-10 h-screen'>
            <h1 className='text-5xl font-thin bordert-b'>Create <span className='font-bold text text-pink-500'>ToDo</span>...... </h1>
            <form onSubmit={handleSubmit(submithandler)}>
                <div className=' flex mt-8 p-2  rounded-2xl'>
                    <label htmlFor="inputtitle" className='text-2xl p-2'>Title:</label>
                    <input
                        {...register("title", { required: "title is empty !" })}
                        type="text"
                        id='inputtitle'
                        placeholder='title...'
                        className='text-2xl w-full border-b px-3 outline-none p-2'
                    />
                </div>
                {/* {errors&&errors.title&&errors.title.message&&<span className='px-5 text-3xl text-red-500'>{errors.title.message}</span> } */}
                {<span className='px-5 text-3xl text-red-500'>{errors?.title?.message}</span>}

                <br />

                <button type="submit" className='p-3 bg-blue-500 rounded-2xl mt-4 text-2xl font-bold active:bg-blue-600 hover:cursor-pointer' >Create ToDo</button>
            </form>
        </div>
    )
}

export default Create