import { useState } from 'react';
import { nanoid } from "nanoid";

const Create = (props) => {

    let tododata = props.tododata;
    let settododata = props.settododata;

    const [title, settitle] = useState('')

    function submithandler(ev) {

        ev.preventDefault();

        const newtodo = {
            title: title,
            id: nanoid(),
            iscomplete: false,
        }
        settododata([...tododata, newtodo]);
        settitle("")
        
    }

    return (
        <div className='w-[60%]  bg-gray-600 p-10 h-screen'>
            <h1 className='text-5xl font-thin bordert-b'>Create <span className='font-bold text'>ToDo</span>...... </h1>
            <form onSubmit={submithandler}>
                <div className=' flex mt-8 p-2  rounded-2xl'>
                    <label htmlFor="inputtitle" className='text-2xl p-2'>Title:</label>
                    <input
                        type="text"
                        id='inputtitle'
                        placeholder='title...'
                        value={title}
                        onChange={(ev) => {
                            settitle(ev.target.value)
                        }}
                        className='text-2xl w-full border-b px-3 outline-none p-2'

                    />
                </div>

                <button type="submit" className='p-3 bg-blue-500 rounded-2xl mt-4 text-2xl font-bold active:bg-blue-600 hover:cursor-pointer' >Create ToDo</button>
            </form>
        </div>
    )
}

export default Create