import { configureStore} from '@reduxjs/toolkit'
import UserSlice from './Reducers/UserSlice'
import ProductSlice from './Reducers/PruductSlice'
// import CartSlice from './Reducers/CartSlice'
let stores=configureStore({
    reducer:{
        userSl:UserSlice,
        productSl:ProductSlice,
        // cartsSl:CartSlice
    }
})
export default stores;