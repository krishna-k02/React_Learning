import "./style.css"

import Nav from './component/Nav'
import Router from './component/Router'

const App = () => {
  return (
    <div>
      <Nav />
      <div className='text-3xl  flex justify-center font-bold font-serif  border '>
        <Router/>
      </div>
    </div>
  )
}

export default App