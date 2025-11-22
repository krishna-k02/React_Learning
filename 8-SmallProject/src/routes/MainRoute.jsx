import {Routes,Route} from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contect from '../pages/Contect'
import Recipes from '../pages/Recipes'
import CreateRacipe from '../pages/CreateRacipe'
import SingleRacipe from '../pages/SingleRacipe'

const MainRoute = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/recipes' element={<Recipes/>} />
      <Route path='/contect' element={<Contect/>} />
      <Route path='/createracipe' element={<CreateRacipe/>} />
      <Route path='/singleracipe/:id' element={<SingleRacipe/>}/>
    </Routes>
  )
}
 
export default MainRoute