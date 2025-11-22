import { NavLink } from 'react-router-dom'
const Nav = () => {
  return (
    // <div className='p-6 bg-gray-300 text-2xl gap-3 flex justify-center'>
    //   <Link to="/" className='border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200' >Home</Link>
    //   <Link to="/service" className='border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200' >Service</Link>
    //   <Link to="/about" className='border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200' >About</Link>
    //   <Link to="/contect" className='border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200' >Contect</Link>
    // </div>

    <div className='p-6 bg-gray-300 text-2xl gap-3 flex justify-center'>
      {/* <NavLink to="/" className={`${(ev)=>{ console.log(ev)}} border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200`} >Home</NavLink>
      <NavLink to="/service" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >Service</NavLink>
      <NavLink to="/about" className={'border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200'} >About</NavLink>
      <NavLink to="/contect" className={'border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200'} >Contect</NavLink> */}

      <NavLink to="/" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >Home</NavLink>
      <NavLink to="/product" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >Pruduct</NavLink>
      <NavLink to="/service" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >Service</NavLink>
      <NavLink to="/about" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >About</NavLink>
      <NavLink to="/contect" className={(ev)=>(ev.isActive?"bg-blue-200 border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200":"border rounded p-1 text-blue-600 active:scale-96 active:text-blue-800 hover:bg-blue-200")} >Contect</NavLink>

    </div>
  )
}

export default Nav