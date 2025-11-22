import { Routes, Route } from 'react-router-dom'

import Home from './Home'
import About from './About'
import Contect from './Contect'
import Service from './Services'
import Product from './Product'
import ProductDetails from './ProductDetails'
import ServiceDetails from './ServiceDetails'

const Router = () => {
    return (
        <div>
            <Routes className="" >
                <Route path="/" element={<Home />} />
                <Route path="/product" element={<Product />} />
                <Route path="/product/details/:name" element={<ProductDetails />} />
                <Route path="/service" element={<Service />}>

                    <Route path="/service/details/:service" element={<ServiceDetails />} />

                </Route>
                <Route path="/about" element={<About />} />
                <Route path="/contect" element={<Contect />} />
            </Routes>
        </div>
    )
}

export default Router