import { lazy, Suspense } from 'react';

import { Routes, Route } from 'react-router-dom'

let Home = lazy(() => import('../pages/Home'))
let About = lazy(() => import('../pages/About'))
let Products = lazy(() => import('../pages/Products'))
let Services = lazy(() => import('../pages/Services'))
let Register = lazy(() => import('../pages/Register'))
let Login = lazy(() => import('../pages/Login'))
let UserProfile = lazy(() => import('../pages/UserProfile'))
let CreateProduct = lazy(() => import('../pages/admin/CreateProduct'))
let Cart = lazy(() => import('../pages/Cart'))
let ShowSinglePruduct = lazy(() => import('../pages/ShowSinglePruduct'))
let Pagenotfound = lazy(() => import('../pages/Pagenotfound'))

const MainRoutes = () => {

  return (
    <Suspense fallback={<h1>Page Loading...</h1>}>
      <Routes class='' >

        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/services' element={<Services />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/userprofile' element={<UserProfile />} />
        <Route path='/createproduct' element={<CreateProduct />} />
        <Route path='/usercart' element={<Cart />} />
        <Route path='/showsingleproduct/:id' element={<ShowSinglePruduct />} />
        <Route path='/*' element={<Pagenotfound />} />

      </Routes>
    </Suspense>
  )
}

export default MainRoutes