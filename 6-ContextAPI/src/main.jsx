import { createRoot } from 'react-dom/client'
import {ToastContainer} from 'react-toastify'
import App from './App.jsx'

import Wrapper from './component/Wrapper'

createRoot(document.getElementById('root')).render(
<Wrapper>
  <App/>
  <ToastContainer position='top-center'/>
</Wrapper>
)


{/* <>
    <App />
    <ToastContainer position='top-center'/>
  </> */}