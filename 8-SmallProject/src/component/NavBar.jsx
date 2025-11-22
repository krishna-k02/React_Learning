import { NavLink } from "react-router-dom"
import { useNavigate } from "react-router-dom"

const NavBar = () => {
  let Navigate = useNavigate();

  return (
    <div className='flex text-2xl justify-between bg-gray-950   p-3 border rounded flex-wrap'>
      <img src="https://themes.muffingroup.com/be/recipes2/wp-content/uploads/2018/07/recipes.png" alt="Image NotFound" className="bg-gray-900 px-2 rounded " />
      <div className="flex  gap-x-5 border rounded px-2 flex-wrap">
        <NavLink to={'/'} className={(ev) => ev.isActive ? ` text-blue-400 text-3xl  rounded p-1 px-2 active:scale-95 ` : `text-3xl text-gray-400 rounded p-1 px-2 active:scale-95`} >Home</NavLink>
        <NavLink to={'/about'} className={(ev) => ev.isActive ? `text-blue-400 text-3xl  rounded p-1 px-2 active:scale-95 ` : `text-3xl text-gray-400 rounded p-1 px-2 active:scale-95`} >About</NavLink>
        <NavLink to={'/recipes'} className={(ev) => ev.isActive ? `text-blue-400 text-3xl  rounded p-1 px-2 active:scale-95 ` : `text-3xl text-gray-400 rounded p-1 px-2 active:scale-95`} >Recipes</NavLink>
        <NavLink to={'/contect'} className={(ev) => ev.isActive ? `text-blue-400 text-3xl  rounded p-1 px-2 active:scale-95 ` : `text-3xl text-gray-400 rounded p-1 px-2 active:scale-95`} >Contect</NavLink>
      </div>
      <NavLink to={'/createracipe'} className={(ev) => ev.isActive ? "text-3xl border-b-2 text-blue-400  px-2 hover:border-blue-500 hover:text-blue-500  hover:bg-gray-600 hover:cursor-pointer active:scale-97 bg-gray-600" : "text-3xl border-b-2 text-white  px-2 hover:border-blue-500 hover:text-blue-500  hover:bg-gray-600 hover:cursor-pointer active:scale-97"}>Create Recipe</NavLink>
      <div className=" flex gap-3 flex-wrap ">
        <button className="text-3xl border rounded px-2  bg-gray-200  text-gray-700 hover:bg-gray-300 hover:cursor-pointer active:scale-97">Login</button>
        <button className="text-3xl border rounded px-2  bg-gray-200 text-gray-700 hover:bg-gray-300 hover:cursor-pointer active:scale-97">SignUP</button>
      </div>
    </div>
    // text-3xl text-gray-400 rounded p-1 px-2 active:scale-95
  )
}

export default NavBar