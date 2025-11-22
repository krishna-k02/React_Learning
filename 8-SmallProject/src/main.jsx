import { createRoot } from 'react-dom/client'
// import './style.css'
import App from './App.jsx'
// import {ToastContainer} from 'react-toastify'
import { ToastContainer } from 'react-toastify';
import {BrowserRouter} from 'react-router-dom'
import Data from './context/DataContext.jsx';

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <Data>
       <ToastContainer/>
        <App/>
    </Data>
  </BrowserRouter>  
)
