import {toast} from 'react-toastify'
import { todocontext } from './Wrapper';
import {useContext} from 'react';
const Read = () => {

  let [tododata,settododata]=useContext(todocontext);

  function deletehandler(id) {
    let newdata = tododata.filter((todo) => todo.id != id)
    settododata(newdata);
    toast.error("Delete todo!")

  }
  let rendertodo = tododata.map((todo) => {
    return <li key={todo.id} className=" flex justify-between text-2xl bg-gray-500 m-1 p-2 rounded-2xl w-full gap-2">
      <span className="w-[80%] bg-gray-400 overflow-visible p-2 rounded-2xl  " >Title:{todo.title}</span>
      {/* <span>Id:{todo.id}</span> */}
      <button onClick={() => deletehandler(todo.id)} className="w-[20%] rounded-2xl bg-red-700 active:bg-red-500 active:scale-90  hover:cursor-pointer border">Delete</button>
    </li>
  })

  return (
    <div className="w-[40%]   bg-gray-600 p-10  ">
      <h1 className="text-4xl"><span className="text-red-600">Pending</span> .. ToDos</h1>
      <ol className="p-2">{rendertodo} </ol>
    </div>
  )
}

export default Read