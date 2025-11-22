import { useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom';


const Services = () => {

  let Navigate = useNavigate();

  let NavigateHandler = (service) => {
    Navigate(`details/${service}`)
  }

  return (
    <div>
      <h1 className=' font-bold'> ServiceDetails</h1>

      <div className=' font-thin px-3 mb-3'>
        <div >
          <h2 className='font-mono underline mb-1'>Services 1</h2>
          <button onClick={() => NavigateHandler("Service 1")} className='border rounded-2xl p-1 text-sm text-gray-600  '>More Services</button>
        </div>

        <div>
          <h2 className='font-mono underline mb-1'>Services 2</h2>
          <button onClick={() => NavigateHandler("Service 2")} className='border rounded-2xl p-1 text-sm text-gray-600 '>More Services</button>
        </div>

        <div>
          <h2 className='font-mono underline mb-1'>Services 3 </h2>
          <button onClick={() => NavigateHandler("Service 3")} className='border rounded-2xl p-1 text-sm text-gray-600' >More Services</button>
        </div>
      </div>
      <hr className='' />
      <div className='text-5xl font-thin'>
        <Outlet />
      </div>
    </div>
  )
}

export default Services