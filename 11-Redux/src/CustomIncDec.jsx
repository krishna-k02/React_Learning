import React from 'react'
import { useState } from 'react'
import { CustomUpdate } from './store/Slice1'
import { useDispatch } from 'react-redux'

const CustomIncDec = () => {

    let Dispatch = useDispatch();

    const [num, setnum] = useState('')

    // console.log(num);
    let update = (num) => {
        Dispatch(CustomUpdate(num))
        setnum("")
    }
    return (
        <div>
            <input type="number" value={num} onChange={(ev) => setnum(ev.target.value)} />

            <button type="submit" onClick={() =>{update(Number(num))}}>Submit</button>
        </div>
    )
}

export default CustomIncDec