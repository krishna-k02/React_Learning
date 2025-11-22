import {useSelector, useDispatch} from 'react-redux';

import { Increament,Decreament,Reset } from './store/Slice1'


const IncDec = () => {

    const Dispatch=useDispatch()

    const count=useSelector((state)=>state.slice1.value)
    console.log(count)

  return (
    <div>
        <h1> Value:{count}</h1>
        <button onClick={()=>{Dispatch(Increament())}}>Increament</button>
        <button onClick={()=>{Dispatch(Decreament())}}>Decreament</button>
        <button onClick={()=>{Dispatch(Reset())}}>Reset</button>
    </div>
  )
}

export default IncDec