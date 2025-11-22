import getuserdata from './store/UserAction'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux';
import { useEffect } from 'react';

const App = () => {
  let Dispatch = useDispatch();

  useEffect(() => {
    Dispatch(getuserdata())


    return () => {

    }
  }, [])

 let data=useSelector((state)=>console.log(state.slice1.data))
//  console.log(data)



  return (
    <div>
      {/* <button onClick={()=>)}> Get Data</button> */}
    </div>
  )
}

export default App