// import {toast } from 'react-toastify'
import './style.css'
import NavBar from './component/NavBar'
import MainRoute from './routes/MainRoute'

const App = () => {
  return (
    <div className='w-screen  bg-gray-600 p-2'>
      <div>
        <NavBar/>
      </div>
      <MainRoute/>
    </div>
  )
}

export default App