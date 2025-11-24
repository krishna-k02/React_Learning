import React from 'react'

import { useSelector, useDispatch } from 'react-redux'
import { Increnment, Descriment, Reset } from './store/CounterSlice'


const Counter = () => {

  const Dispatch = useDispatch();
  const count = useSelector(state => state.counter.count)


  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={() => Dispatch(Descriment())}>Descrise -1</button>
      <button onClick={() => Dispatch(Increnment())}>Increase +1</button>
      <button onClick={() => Dispatch(Reset())}>Reset</button>
    </div>
  )
}

export default Counter